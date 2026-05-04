<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use App\Models\Role;
use Illuminate\Support\Facades\DB;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        DB::table('roles')->truncate();
        // Ensure Superadmin role exists
        $super = Role::firstOrCreate(['name' => 'Superadmin'], ['description' => 'Superadmin']);
        $super = Role::firstOrCreate(['name' => 'Manager'], ['description' => 'Manager']);

        $user = User::first();
        if (!$user->hasRole($super->name)) {
            $user->assignRole($super->name);
        }
    }
}
