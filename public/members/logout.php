<?php
declare(strict_types=1);
require __DIR__ . '/lib.php';

clear_cookie(MEMBER_COOKIE);
redirect('/guide/');
