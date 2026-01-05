<?php

namespace App\Traits;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

trait QueryFilterableTrait
{
    /**
     * Apply general filter to query
     */
    protected function applyGeneralFilter(Builder $query, Request $request): Builder
    {
        $filters= $request->filters();
        // Cast 'active' to boolean
        if (isset($filters['active'])) {
            $filters['active'] = filter_var($filters['active'], FILTER_VALIDATE_BOOLEAN);
        }

        foreach($filters as $key => $value) {
            if(isset($value) && !in_array($key, ['from', 'to', 'role'])) {
                $query->where($key, $value);
            }

            if($key == 'from') {
                $query->where('created_at', '>=', $value);
            }

            if($key == 'to') {
                $query->where('created_at', '<=', $value);
            }
        }

        return $query;
    }


    /**
     * Apply search filter to query
     */
    protected function applySearchFilter(Builder $query, Request $request, string $requestField = 'name', ?array $fields = null): Builder
    {
        $fields = $fields ?? [$requestField];
        $searchTerm = $request->input($requestField);

        if ($searchTerm) {
            $query->where(function ($q) use ($searchTerm, $fields) {
                foreach ($fields as $field) {
                    $q->orWhere($field, 'like', "%{$searchTerm}%");
                }
            });
        }

        return $query;
    }
}
