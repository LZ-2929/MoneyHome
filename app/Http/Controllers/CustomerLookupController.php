<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CashCustomer;
use App\Models\CorporateCustomer;
use App\Models\CashCustomerBeneficiary;
use App\Models\CorporateCustomerBeneficiary;

use Illuminate\Support\Facades\DB;

class CustomerLookupController extends Controller
{

    public function multiSearch(Request $request)
    {
        $keyword = trim($request->query('query', ''));

        // prevent empty / 1-char search
        if ($keyword === '' || strlen($keyword) < 2) {
            return response()->json([]);
        }

        $like = '%' . $keyword . '%';

        $sql = "
            SELECT typ, id, name, customer_code, ic, mobile_no, nationality, address1, address2, postal_code, country
            FROM
            (
                SELECT 
                    0 AS typ,
                    id,
                    name,
                    customer_code,
                    ic,
                    mobile_no AS mobile_no,
                    nationality,
                    address AS address1,
                    address_2 AS address2,
                    postal_code,
                    country,
                    CONCAT(
                        IFNULL(name, ''), ' ',
                        IFNULL(customer_code, ''), ' ',
                        IFNULL(ic, ''), ' ',
                        IFNULL(mobile_no, '')
                    ) AS search_text
                FROM cash_customers
                WHERE active = 1

                UNION ALL

                SELECT 
                    1 AS typ,
                    id,
                    name,
                    customer_code,
                    repIc AS ic,
                    phone1 AS mobile_no,
                    '' AS nationality,
                    address AS address1,
                    address_2 AS address2,
                    postal_code,
                    country,
                    CONCAT(
                        IFNULL(customer_code, ''), ' ',
                        IFNULL(name, ''), ' ',
                        IFNULL(repIc, ''), ' ',
                        IFNULL(phone1, '')
                    ) AS search_text
                FROM corporate_customers
                WHERE active = 1
            ) x
            WHERE search_text LIKE ?
            ORDER BY name
        ";

        $rows = DB::select($sql, [$like]);

        return response()->json($rows);
    }

    // Search by customer code or NRIC
   public function search(Request $request)
    {
        $query = $request->input('query');

        // Cash customers
        $cash = CashCustomer::where('customer_code', 'LIKE', "%{$query}%")
            ->orWhere('ic', 'LIKE', "%{$query}%")
            ->orWhere('name', 'LIKE', "%{$query}%")  
            ->get();
        $corp = CorporateCustomer::where('customer_code', 'LIKE', "%{$query}%")
            ->orWhere('repIc', 'LIKE', "%{$query}%")
            ->orWhere('repName', 'LIKE', "%{$query}%")
            ->get();

        // Normalize results
        $results = [];

        foreach ($cash as $c) {
            $results[] = [
                'customer_id'   => $c->id,
                'customer_code' => $c->customer_code,
                'name'          => $c->name,
                'ic'            => $c->ic,
                'mobile_no'     => $c->mobile_no,
                'nationality'   => $c->nationality,
                'address1'      => $c->address,
                'address2'      => $c->address_2,
                'postal_code'   => $c->postal_code,
                'country'       => $c->country,
                'unit'          => $c->unit,
                'type'          => 'individual',
            ];
        }

        foreach ($corp as $c) {
            $results[] = [
                'customer_id'   => $c->id,
                'customer_code' => $c->customer_code,
                'name'          => $c->repName . ' (Corporate)',
                'ic'            => $c->repIc,
                'mobile_no'     => $c->repPhoneNumber,
                'nationality'   => $c->repNationality,
                'address1'      => $c->repAddress1,
                'address2'      => $c->repAddress2,
                'postal_code'   => $c->repPostalCode,
                'country'       => $c->repCountry,
                'unit'          => $c->repUnitNo,
                'type'          => 'corporate',
            ];
        }

        return response()->json($results);
    }

    // Get beneficiary list
    public function beneficiaries($id, Request $request)
    {
        $type = $request->input('type');

        if ($type == 0) $type = 'individual';
        
        if ($type === 'individual') {
            $bene = CashCustomerBeneficiary::where('cash_customer_id', $id)->get();
        } else {
            $bene = CorporateCustomerBeneficiary::where('corporate_customer_id', $id)->get();
        }

        return response()->json($bene);
    }
}