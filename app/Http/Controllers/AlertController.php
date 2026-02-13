<?php

namespace App\Http\Controllers;

use App\Http\Requests\AlertCreateRequest;
use App\Http\Requests\AlertUpdateRequest;
use App\Http\Requests\AlertListRequest;
use App\Models\Alert;
use Illuminate\Http\Request;
//use Illuminate\Http\JsonResponse;

class AlertController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(AlertListRequest $request)
    {
        $query = Alert::query();

        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('nric', 'like', "%{$search}%");
            });
        }
        
        $query->orderBy('id', 'desc');

        // Simple list or optional pagination
        if ($request->filled('per_page')) {
            $alerts = $query->paginate((int) $request->input('per_page', 10));
            return response()->json([
                'data' => $alerts->items(),
                'meta' => [
                    'current_page' => $alerts->currentPage(),
                    'per_page'     => $alerts->perPage(),
                    'total'        => $alerts->total(),
                ],
            ]);
        }

        $alerts = $query->get();
        return response()->json(['data' => $alerts]);
    }

    /**
     * Store a newly created resource in storage.
     
    public function store(AlertCreateRequest $request)
    {
        $alert = Alert::create($request->validated());
        return response()->json(['data' => $alert], 201);
    }
        */
    public function store(AlertCreateRequest $request)
    {
        try {
            $validated = $request->validated();
            \Log::info('Validated payload:', $validated);
            $alert = Alert::create($validated);
            return response()->json(['data' => $alert], 201);
        } catch (\Exception $e) {
            \Log::error('Create failed: '.$e->getMessage());
            return response()->json(['error' => 'Server error'], 500);
        }

    }


    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(AlertUpdateRequest $request, Alert $alert)
    {
        $alert->update($request->validated());
        return response()->json(['data' => $alert]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Alert $alert)
    {
        $alert->delete();
        return response()->json([], 204);
    }
    /**
     * Deactivate the specified resource.
     */
    public function deactivate($id)
    {
        $alert = Alert::findOrFail($id);
        $alert->delete(); // sets deleted_at timestamp instead of removing row

        return response()->json(null, 204);
    }

    public function restore($id)
    {
        $alert = Alert::withTrashed()->findOrFail($id);
        $alert->restore(); // clears deleted_at
        return response()->json(['message' => 'Alert restored']);
    }


}
