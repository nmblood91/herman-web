// Turns a SolidCraft 3MF export of the electronics box lid (one object per
// body) into a 3MF the slicer opens as ONE object made of colour-group parts,
// so each group can be given its own filament (Bambu Studio: right-click a
// part > Change filament).
//
//   node scripts/lid-3mf.cjs <in.3mf> <out.3mf>
//
// Export the input from "electronics box.sc" with file.export, format 3mf,
// listing "front" and every inlay and lettering body. A body whose name
// matches no group below stops the script, so a new inlay can't go missing.

const fs = require("fs");
const zlib = require("zlib");

const groups = [
  { name: "Plate", color: "#5E43B7", match: (n) => n === "front" },
  { name: "Border", color: "#3F8E43", match: (n) => n === "Front border" },
  { name: "Lettering", color: "#3F8E43", match: (n) => n.startsWith("Herman lettering") },
  { name: "Corner inlays", color: "#3F8E43", match: (n) => n.startsWith("Front corner inlays") },
  { name: "Side inlays", color: "#3F8E43", match: (n) => n.startsWith("Front side inlays") },
  {
    name: "Accents",
    color: "#3F8E43",
    match: (n) => /^Front (side accents|accent inlays|chevrons)/.test(n),
  },
];

// --- minimal zip reading and writing (3MF is a zip) ---
function readZip(buf) {
  let eocd = buf.length - 22;
  while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
  if (eocd < 0) throw new Error("not a zip file");
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const files = {};
  for (let i = 0; i < count; i++) {
    const method = buf.readUInt16LE(p + 10);
    const csize = buf.readUInt32LE(p + 20);
    const nlen = buf.readUInt16LE(p + 28);
    const xlen = buf.readUInt16LE(p + 30);
    const clen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nlen);
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const data = buf.subarray(start, start + csize);
    files[name] = method === 0 ? data : zlib.inflateRawSync(data);
    p += 46 + nlen + xlen + clen;
  }
  return files;
}

function writeZip(files) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const data = Buffer.isBuffer(content) ? content : Buffer.from(content, "utf8");
    const packed = zlib.deflateRawSync(data);
    const nameBuf = Buffer.from(name, "utf8");
    const crc = zlib.crc32(data);
    const head = Buffer.alloc(30);
    head.writeUInt32LE(0x04034b50, 0);
    head.writeUInt16LE(20, 4);
    head.writeUInt16LE(8, 8);
    head.writeUInt32LE(crc, 14);
    head.writeUInt32LE(packed.length, 18);
    head.writeUInt32LE(data.length, 22);
    head.writeUInt16LE(nameBuf.length, 26);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(8, 10);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(packed.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28);
    cen.writeUInt32LE(offset, 42);
    locals.push(head, nameBuf, packed);
    centrals.push(cen, nameBuf);
    offset += head.length + nameBuf.length + packed.length;
  }
  const central = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(centrals.length / 2, 8);
  end.writeUInt16LE(centrals.length / 2, 10);
  end.writeUInt32LE(central.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, central, end]);
}

// --- main ---
const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("usage: node scripts/lid-3mf.cjs <in.3mf> <out.3mf>");
  process.exit(1);
}
const files = readZip(fs.readFileSync(input));
const modelName = Object.keys(files).find((n) => n.endsWith(".model"));
const xml = files[modelName].toString("utf8");

const merged = groups.map((g) => ({ ...g, verts: [], tris: [], bodies: 0 }));
const objectRe = /<object\b([^>]*)>([\s\S]*?)<\/object>/g;
for (const [, attrs, body] of xml.matchAll(objectRe)) {
  const name = (attrs.match(/\bname="([^"]*)"/) || [])[1];
  const group = merged.find((g) => g.match(name));
  if (!group) throw new Error(`body "${name}" is in no colour group: add it to groups`);
  const base = group.verts.length;
  for (const [, x, y, z] of body.matchAll(/<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"/g)) {
    group.verts.push([+x, +y, +z]);
  }
  for (const [, a, b, c] of body.matchAll(/<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"/g)) {
    group.tris.push([+a + base, +b + base, +c + base]);
  }
  group.bodies++;
}

const out = [];
out.push('<?xml version="1.0" encoding="UTF-8"?>');
out.push('<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">');
out.push(' <metadata name="Title">Herman electronics box lid</metadata>');
out.push(" <resources>");
out.push('  <basematerials id="1">');
for (const g of merged) out.push(`   <base name="${g.name}" displaycolor="${g.color}"/>`);
out.push("  </basematerials>");
merged.forEach((g, i) => {
  if (!g.bodies) throw new Error(`colour group "${g.name}" got no bodies: check the export`);
  out.push(`  <object id="${i + 2}" type="model" name="${g.name}" pid="1" pindex="${i}">`);
  out.push("   <mesh>");
  out.push("    <vertices>");
  for (const [x, y, z] of g.verts) out.push(`     <vertex x="${x}" y="${y}" z="${z}"/>`);
  out.push("    </vertices>");
  out.push("    <triangles>");
  for (const [a, b, c] of g.tris) out.push(`     <triangle v1="${a}" v2="${b}" v3="${c}"/>`);
  out.push("    </triangles>");
  out.push("   </mesh>");
  out.push("  </object>");
});
const lidId = merged.length + 2;
out.push(`  <object id="${lidId}" type="model" name="Electronics box lid">`);
out.push("   <components>");
merged.forEach((g, i) => out.push(`    <component objectid="${i + 2}"/>`));
out.push("   </components>");
out.push("  </object>");
out.push(" </resources>");
out.push(" <build>");
out.push(`  <item objectid="${lidId}"/>`);
out.push(" </build>");
out.push("</model>");

const result = { ...files, [modelName]: out.join("\n") };
fs.writeFileSync(output, writeZip(result));
for (const g of merged) {
  const zs = g.verts.map((v) => v[2]);
  console.log(
    `${g.name}: ${g.bodies} bodies, ${g.tris.length} triangles, z ${Math.min(...zs).toFixed(2)}..${Math.max(...zs).toFixed(2)}`,
  );
}
console.log(`wrote ${output}`);
