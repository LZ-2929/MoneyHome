<?php

namespace App\Providers;

use App\Models\CashCustomer;
use App\Models\CorporateCustomer;
use App\Models\User;
use App\Policies\CashCustomerPolicy;
use App\Policies\CorporateCustomerPolicy;
use App\Policies\UserPolicy;
use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
     protected $policies = [
        User::class => UserPolicy::class,
        CashCustomer::class => CashCustomerPolicy::class,
        CorporateCustomer::class => CorporateCustomerPolicy::class
    ];

    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->registerPolicies();
    }
}
