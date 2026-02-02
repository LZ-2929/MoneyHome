<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Location;

class BranchController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    public function getBranches(){
      return Location::whereNull('deleted_at')->get();
    }

    public function index()
    {
        return Location::orderBy('location_code')->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
          'location_code' => 'required|string|max:20|unique:locations,location_code',
          'name' => 'required|string|max:255',
          'address' => 'nullable|string|max:255',
          'postal_code' => 'nullable|string|max:10',
          'phone' => 'nullable|string|max:20',
          'fax' => 'nullable|string|max:20',
          'active' => 'required|boolean',
        ]);

        $branch = Location::create([
          'location_code' => strtoupper($data['location_code']),
          'name' => $data['name'],
          'address' => $data['address'] ?? null,
          'postal_code' => $data['postal_code'] ?? null,
          'phone' => $data['phone'] ?? null,
          'fax' => $data['fax'] ?? null,
          'active' => $data['active'],
          'updated_by' => auth('api')->id(),
        ]);

        return response()->json([
          'message' => 'Branch created',
          'data' => $branch,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $branch = Location::findOrFail($id);
        return response()->json($branch);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $branch = Location::findOrFail($id);

        $data = $request->validate([
          'location_code' => 'required|string|max:20|unique:locations,location_code,' . $id,
          'name' => 'required|string|max:255',
          'address' => 'nullable|string|max:255',
          'postal_code' => 'nullable|string|max:10',
          'phone' => 'nullable|string|max:20',
          'fax' => 'nullable|string|max:20',
          'active' => 'required|boolean',
        ]);

        $branch->update([
          'location_code' => strtoupper($data['location_code']),
          'name' => $data['name'],
          'address' => $data['address'] ?? null,
          'postal_code' => $data['postal_code'] ?? null,
          'phone' => $data['phone'] ?? null,
          'fax' => $data['fax'] ?? null,
          'active' => $data['active'],
          'updated_by' => auth('api')->id(),
        ]);

        return response()->json([
          'message' => 'Branch updated',
          'data' => $branch,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $branch = Location::findOrFail($id);

        $branch->deleted_at = now();
        $branch->active = false;
        $branch->deleted_by = auth('api')->id();
        $branch->save();

        // $branch->update(['active' => false]);

        return response()->json(['message' => 'Branch deleted successfully']);
    }
}
