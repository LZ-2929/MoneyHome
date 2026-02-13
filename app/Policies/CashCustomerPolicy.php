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
        \Log::info($user->hasRole(['Superadmin', 'Admin']));
        return $user->hasRole(['Superadmin', 'Admin']);
    }

    public function delete(User $user, CashCustomer $target)
    {
        return $user->hasRole(['Superadmin', 'Admin']);
    }
}
