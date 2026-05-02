<?php

return [
  'tries' => env('SCREENING_TRIES', 3),
  'backoff' => env('SCREENING_BACKOFF', 10), // seconds
];