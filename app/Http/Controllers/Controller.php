<?php

namespace App\Http\Controllers;

use App\Traits\QueryFilterableTrait;

abstract class Controller
{
    use QueryFilterableTrait;
}
