<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Permission;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        DB::table('model_has_permissions')->truncate();
        DB::table('model_has_roles')->truncate();
        DB::table('role_has_permissions')->truncate();
        DB::table('roles')->truncate();
        DB::table('permissions')->truncate();

        $permissions = [

            'dashboard.view',
            'remit.view', 'remit.create', 'remit.edit', 'remit.delete',
            'customer.view', 'customer.create', 'customer.edit', 'customer.delete',
            'customer_transaction_limit.view', 'customer_transaction_limit.create', 'customer_transaction_limit.edit', 'customer_transaction_limit.delete',
            'high_risk_customer.view', 'high_risk_customer.create', 'high_risk_customer.edit', 'high_risk_customer.delete',
            'rebate.view', 'rebate.create', 'rebate.edit', 'rebate.delete',
            'customer_balance.view', 'customer_balance.create', 'customer_balance.edit', 'customer_balance.delete',
            'buy_sell_transaction.view', 'buy_sell_transaction.create', 'buy_sell_transaction.edit', 'buy_sell_transaction.delete',
            'daily_currency_rate.view', 'daily_currency_rate.create', 'daily_currency_rate.edit', 'daily_currency_rate.delete',
            'location_currency_stock.view', 'location_currency_stock.create', 'location_currency_stock.edit', 'location_currency_stock.delete',
            'currency_stock.view', 'currency_stock.create', 'currency_stock.edit', 'currency_stock.delete',
            'agent_daily_rate.view', 'agent_daily_rate.create', 'agent_daily_rate.edit', 'agent_daily_rate.delete',
            'str.view',
            'screening_management.view',
            'mas.view',
            'alert_list.view', 'alert_list.create', 'alert_list.edit', 'alert_list.delete',
            'audit_history_log.view',
            'agent_processing_report.view',
            'daily_operation_report.view',
            'transaction_profit_report.view',
            'bi_report.view',
            'gain_lost_profit_report.view',
            'company_setting.view', 'company_setting.create', 'company_setting.edit', 'company_setting.delete',
            'user_roles_management.view',
            'user.create', 'user.edit', 'user.delete',
            'roles.create', 'roles.edit', 'roles.delete',
            'system_master_data.view', 'system_master_data.create', 'system_master_data.edit', 'system_master_data.delete',
            'service_charge.view', 'service_charge.create', 'service_charge.edit', 'service_charge.delete',   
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
