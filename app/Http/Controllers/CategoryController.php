<?php

namespace App\Http\Controllers;

use App\Http\Resources\CurrencyListingResource;
use Illuminate\Http\Request;
use App\Models\Category;

use Illuminate\Support\Facades\DB;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    public function swiftSearch(Request $request)
    {
        $keyword = trim((string) $request->query('query', ''));

        if ($keyword === '' || strlen($keyword) < 2) {
            return response()->json([]);
        }

        $rows = DB::table('categories as s')
            ->leftJoin('categories as b', function ($join) {
                $join->on('b.id', '=', 's.name')
                    ->where('b.category', '=', 'BANK')
                    ->where('b.active', '=', 1);
            })
            ->where('s.category', 'SWIFT')
            ->where('s.active', 1)
            ->where(function ($q) use ($keyword) {
                $q->where('s.code', 'like', '%' . $keyword . '%')
                ->orWhere('s.description', 'like', '%' . $keyword . '%')
                ->orWhere('b.name', 'like', '%' . $keyword . '%');
            })
            ->orderBy('s.code', 'asc')
            // ->limit(20)
            ->get([
                's.id',
                's.code',
                's.name as bank_id',
                's.description as bank_branch',
                'b.name as bank_name',
                's.country_id',
            ]);

        return response()->json($rows);
    }


    public function options(Request $request)
    {
        $category = trim((string) $request->query('category', ''));
        $search = trim((string) $request->query('search', ''));

        if ($category === '') {
            return response()->json([]);
        }

        $query = Category::query()
            ->select('id', 'code', 'name', 'display_order')
            ->where('active', 1)
            ->where('category', strtoupper($category));

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('code', 'like', '%' . $search . '%')
                ->orWhere('name', 'like', '%' . $search . '%');
            });
        }

        $rows = $query
            ->orderBy('display_order', 'asc')
            ->orderBy('name', 'asc')
            // ->limit(20)
            ->get()
            ->map(function ($row) {
                return [
                    'value' => $row->id,
                    'label' => $row->name,
                    'code' => $row->code,
                ];
            })
            ->values();

        return response()->json($rows);
    }

    public function currencyOptionListing(Request $request)
    {
        $r = Category::where('active', true)
        ->where('category', 'CURRENCY');
        return CurrencyListingResource::collection($r->get());
    }

    public function currencyOptionListingAll(Request $request)
    {
        $r = Category::where('category', 'CURRENCY');
        return CurrencyListingResource::collection($r->get());
    }

    // For detailed listing with id, code, and name in Remit Page
    public function currencyOptionListingDetailed(Request $request)
    {
        $currencies = Category::where('active', true)
            ->where('category', 'CURRENCY')
            ->get();

        return response()->json($currencies->map(function ($c) {
            return [
                'id'   => $c->id,
                'code' => $c->code,   // short code like AED
                'name' => $c->name,   // full name like Emirati Dirham
            ];
        }));
    }


    public function index(Request $request)
    {
        $category = $request->query('category');
        $itemsPerPage = $request->query('itemsPerPage', 50); // Default to 50 if not provided
        $currentPage = $request->query('currentPage', 1); // Default to page 1 if not provided

        $search = trim((string) $request->query('search', ''));

        $query = Category::query();

        if ($category) {
            $query->where('category', $category);
            $query->orderBy('name');
        }

        $query->orderBy('name');

        if ($search !== '') {
        $query->where(function ($q) use ($search) {
            $q->where('code', 'LIKE', "%{$search}%")
              ->orWhere('name', 'LIKE', "%{$search}%")
              ->orWhere('description', 'LIKE', "%{$search}%");
        });
    }

        // Apply pagination
        $categories = $query->paginate($itemsPerPage, ['*'], 'page', $currentPage);

        return response()->json([
            'category' => $categories
        ]);

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
        'category' => 'required|string|max:50',
        'code' => 'required|string|max:50|unique:categories',
        'name' => 'required|string|max:255',
        'description' => 'nullable|string|max:500',
        'active' => 'boolean|nullable',
        'country_id' => 'nullable|integer', // Only for SWIFT
        'is_true' => 'nullable|boolean', // Conditional for certain categories
        ]);

        $category = Category::create([
        'category' => $validated['category'],
        'code' => strtoupper($validated['code']),  // Make sure code is uppercase
        'name' => $validated['name'],
        'description' => $validated['description'] ?? null,
        'active' => $validated['active'] ?? true,
        'country_id' => $validated['country_id'] ?? null,
        'is_true' => $validated['is_true'] ?? false,
        'created_by' => auth()->id(),  // Track who created the category
        ]);

        return response()->json([
        'message' => 'Category created successfully.',
        'data' => $category,
        ], 201);        
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        // $category = Category::findOrFail($id);
        // return response()->json($category);

        $category = Category::where('category', $id)->first();

        // Check if category exists
        if (!$category) {
            return response()->json(['message' => 'Category not found'], 404);
        }

        // Return the category in JSON format if found
        return response()->json([
            'category' => $category
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $category = Category::findOrFail($id);

        $validated = $request->validate([
        'category' => 'required|string|max:50',
        'code' => 'required|string|max:50|unique:categories,code,' . $id,
        'name' => 'required|string|max:255',
        'description' => 'nullable|string|max:500',
        'active' => 'boolean|nullable',
        'country_id' => 'nullable|integer',
        'is_true' => 'nullable|boolean',
        ]);

        $category->update([
        'category' => $validated['category'],
        'code' => strtoupper($validated['code']),
        'name' => $validated['name'],
        'description' => $validated['description'] ?? null,
        'active' => $validated['active'] ?? true,
        'country_id' => $validated['country_id'] ?? null,
        'is_true' => $validated['is_true'] ?? false,
        'updated_by' => auth()->id(),  // Track who updated the category
        ]);

        return response()->json([
            'message' => 'Category updated successfully.',
            'data' => $category,
        ]);

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $category = Category::findOrFail($id);

        $category->deleted_by = auth()->id();
        $category->save();

        $category->delete();

        return response()->json([
            'message' => 'Item has been deleted successfully.',
        ]);
    }
}
