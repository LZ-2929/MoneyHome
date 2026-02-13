<?php

namespace App\Policies;

use App\Models\CorporateCustomer;
use App\Models\User;

class CorporateCustomerPolicy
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

    public function update(User $user, CorporateCustomer $target)
    {
        if ($user->id === $target->id) return true;
        return $user->hasRole(['Superadmin', 'Admin']);
    }

    public function delete(User $user, CorporateCustomer $target)
    {
        if ($user->id === $target->id) return false;
        return $user->hasRole(['Superadmin', 'Admin']);
    }
}
