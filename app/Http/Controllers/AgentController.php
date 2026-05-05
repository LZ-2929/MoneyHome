<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CorporateCustomer;

class AgentController extends Controller
{
    /**
     * Return agent list
     */
    public function index(Request $request)
    {
        // Optional filter: search by name
        $search = trim((string) $request->query('search', ''));

        $query = CorporateCustomer::query()
            ->where('agent', 1)
            ->select([
                'id as value',
                'name as label',
                'agent_code as code',
            ]);

        if ($search !== '') {
            $query->where('name', 'LIKE', "%{$search}%");
        }

        $agents = $query->orderBy('name')->get();

        return response()->json(['data' => $agents]);
    }
}
