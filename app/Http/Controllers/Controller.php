<?php

namespace App\Http\Controllers;

use App\Traits\QueryFilterableTrait;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

abstract class Controller
{
    use QueryFilterableTrait;
    use AuthorizesRequests;
}
