# Filming: from raw footage to a ticked video

How Nick's filmed takes get processed. Transcription runs on the **desktop** (RTX 2070), not the laptop: Whisper on the GPU is many times faster than on the laptop's CPU.

## Where the footage goes

Nick drops each take in `C:\Users\Higgins\Desktop\herman video dump` on the desktop, phone clips with their `PXL_` names. He keeps only the takes he likes: when he names them, rename those and send the rest (false starts, silent clips, test photos) to the Recycle Bin. When he says new footage is in, process every file that doesn't end in `_raw` yet.

## For each new file

1. **Transcribe it** with Whisper (setup below):

   ```
   whisper "<file>" --model medium --language en --output_format txt --output_dir "C:\Users\BigCheese\Documents\herman\videos" --device cuda
   ```

2. **Work out which video it is.** Nick says the step's name at the start of each take ("this is Wire the power, take one"). Otherwise match the transcript against the scripts in `docs/nicks-video-outlines/` and the step list in `src/data/tracks.ts`. If it's still unclear, pull a few frames (`ffmpeg -i "<file>" -vf "fps=1/15,scale=768:-1" frame_%03d.jpg`) and look. If you're still unsure, ask Nick before renaming.
3. **Rename it** after the step slug (or skill or Explore video), with `_raw` at the end, and the transcript beside it:
   - `wire-the-power_raw.mp4` and `wire-the-power_raw.txt`
   - a second take of the same video: `wire-the-power_take2_raw.mp4`
   - Never overwrite an existing file. Keep the original extension.
   - **When Nick names the keeper take** of a video, send that video's other takes (video and transcripts) to the Recycle Bin, and note the keeper in the video's outline. Keep every take until then.
4. **Tick it as filmed** on that video's line in [TODO.md](TODO.md): change `filmed ☐` to `filmed ☑ <YYYY-MM-DD>`. The dev tracker (`npm run dev`, then `/dev/tracker/`) picks it up on reload.
5. **Compare it with the script** in `docs/nicks-video-outlines/` (and the step page in `src/content/steps/`). Tell Nick about any beat that's missing, and anything he said on camera that differs from the step page (a part, a size, an order), so the page or the edit can be fixed.

Keep the transcripts short in conversation: read the `.txt` files, don't paste whole transcripts back to Nick.

## One-time setup on the desktop

Run these once in PowerShell if `whisper` and `ffmpeg` aren't found:

```
winget install Gyan.FFmpeg
winget install astral-sh.uv
uv tool install --python 3.12 openai-whisper --with torch --extra-index-url https://download.pytorch.org/whl/cu124 --index-strategy unsafe-best-match
uv tool update-shell
```

Open a new terminal afterwards so the PATH changes take effect. In Git Bash, prepend the tools folder if needed: `export PATH="/c/Users/BigCheese/.local/bin:$PATH"`.

**Check it's on the GPU:** a run with `--device cuda` fails straight away if torch can't see the card. If that happens, the CPU build of torch got installed: run the `uv tool install` line again with `--reinstall`. The 2070 has 8 GB, enough for the `medium` model (the best trade-off for speed and accuracy); `small` is faster if needed.

On the laptop (CPU only), the same commands work with `--model base --device cpu --fp16 False`, just slowly.
