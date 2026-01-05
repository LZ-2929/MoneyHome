<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [
            'dashboard.view',
            'roles.view', 'roles.create', 'roles.edit', 'roles.delete',
        ];

        // Create permissions
        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }

        // Create roles
        $superadmin = Role::firstOrCreate(['name' => 'Superadmin']);
        $admin = Role::firstOrCreate(['name' => 'Admin']);

        // Assign all permissions to Superadmin
        $superadmin->syncPermissions($permissions);

        // Assign all view permissions to Admin
        $adminPermissions = array_filter($permissions, function($perm) {
            return strpos($perm, 'delete') === false;
        });
        $admin->syncPermissions($adminPermissions);
    }
}
