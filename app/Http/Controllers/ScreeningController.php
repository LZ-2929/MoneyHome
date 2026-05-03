<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Screening;
use App\Models\Remits;
use App\Jobs\RunScreeningJob;

class ScreeningController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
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
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function getByRemit(Request $request){
        $remitId = $request->remit_id;
        $type = $request->is_beneficiary; // 0 = customer, 1 = beneficiary

        $screening = Screening::where('remit_id', $remitId)
            ->where('is_bene', $type)
            ->latest()
            ->first();

        if (!$screening) {
            return response()->json(['data' => null]);
        }

        return response()->json([
            'data' => $screening
        ]);        
    }

    //KIV this part!! for status
    // 0 = pending / not started
    // 1 = clean / approved
    // 2 = review required
    // 3 = rejected / blocked
    // 4 = failed API
    // 5 = processing    
    public function approve(Request $request, $id)
    {   
        $approve_status = 1;
        $request->validate([
            'remit_id' => 'required|integer',
            'remarks' => 'required|string|min:3',
            'is_bene' => 'required|integer|in:0,1',
        ]);
                
        $screening = Screening::findOrFail($id);

        $screening->approved_status = $approve_status;
        $screening->status = $approve_status;
        $screening->is_manual = 1;    
        $screening->approved_dt = now();
        $screening->approved_by = auth()->id();
        $screening->updated_by = auth()->id();
        $screening->result_text = $request->remarks;

        $screening->save();
 
        $statusColumn = $request->is_bene === 1
            ? 'beneficiary_screening'
            : 'customer_screening';

        $remit = Remits::findOrFail($request->remit_id);
        $remit->update([
            $statusColumn => $approve_status,
        ]);

        return response()->json(['message' => 'Approved']);
    }

    public function reject(Request $request, $id)
    {           
        $reject_status = 3;
        $request->validate([
            'remit_id' => 'required|integer',
            'remarks' => 'required|string|min:3',
            'is_bene' => 'required|integer|in:0,1',
        ]);

        $screening = Screening::findOrFail($id);

        $screening->approved_status = $reject_status;
        $screening->status = $reject_status;
        $screening->is_manual = 1;
        $screening->approved_dt = now();
        $screening->approved_by = auth()->id();
        $screening->updated_by = auth()->id();
        $screening->result_text = $request->remarks;

        $screening->save();

        $statusColumn = $request->is_bene === 1
            ? 'beneficiary_screening'
            : 'customer_screening';

        $remit = Remits::findOrFail($request->remit_id);
        $remit->update([
            $statusColumn => $reject_status,
        ]);


        return response()->json(['message' => 'Rejected']);
    }

    public function screenNow(Request $request)
    {
        $request->validate([
            'remit_id' => 'required|integer|exists:remits,id',
            'is_bene' => 'required|integer|in:0,1',
        ]);

        $remit = Remits::findOrFail($request->remit_id);

        $isBene = (int) $request->is_bene;

        $statusColumn = $isBene === 1
            ? 'beneficiary_screening'
            : 'customer_screening';

        $screeningIdColumn = $isBene === 1
            ? 'beneficiary_screening_result_id'
            : 'customer_screening_result_id';

        // update screening row to PROCESSING
        $screeningId = $remit->{$screeningIdColumn};

        if ($screeningId) {
            Screening::where('id', $screeningId)->update([
            'status' => 5, // processing
            'error_message' => null,
            ]);
        }

        // update remit status
        $remit->update([
            $statusColumn => 5,
        ]);

        // dispatch job 
        RunScreeningJob::dispatch(
            $remit->id,
            $isBene
        )->afterCommit();

        return response()->json([
            'message' => 'Screening started',
            'data' => [
            'remit_id' => $remit->id,
            'is_bene' => $isBene,
            'status' => 5,
            ]
        ]);
    }    
}
