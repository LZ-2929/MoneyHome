<?php

namespace App\Policies;

use App\Models\CashCustomer;
use App\Models\User;

class CashCustomerPolicy
{
    /**
     * Create a new policy instance.
     */
    public function __construct()
    {
        //
    }

    public function create(User $user)
    {
        return $user->hasRole(['Superadmin', 'Admin']);
    }

    public function update(User $user, CashCustomer $target)
    {
        if ($user->id === $target->id) return true;
        return $user->hasRole(['Superadmin', 'Admin']);
    }

    public function delete(User $user, CashCustomer $target)
    {
        if ($user->id === $target->id) return false;
        return $user->hasRole(['Superadmin', 'Admin']);
    }
}
