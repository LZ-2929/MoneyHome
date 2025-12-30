<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Ensure Superadmin role exists
        $super = Role::firstOrCreate(['name' => 'Superadmin']);

        $user = User::first();
        if (!$user->hasRole($super->name)) {
            $user->assignRole($super->name);
        }
    }
}
