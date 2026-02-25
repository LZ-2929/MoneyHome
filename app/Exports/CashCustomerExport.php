<?php

namespace App\Exports;

use App\Http\Resources\CashCustomerResource;
use App\Models\CashCustomer;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithChunkReading;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class CashCustomerExport implements FromQuery, WithMapping, WithChunkReading, WithHeadings
{
    /**
    * @return \Illuminate\Support\Query
    */
    public function query()
    {
        return CashCustomer::with('location')->orderBy('id', 'desc');
    }

    public function map($customer): array
    {
        $data = (new CashCustomerResource($customer))->resolve();

        return [
            $data['id'],
            $data['customer_code'],
            $data['ic'],
            $data['name'],
            $data['active'],
            $data['dob'] ?? '',
            $data['doe'] ?? '',
            $data['nationality'],
            $data['id_type'],
            $data['country'],
            $data['postal_code'],
            $data['address'],
            $data['address_2'],
            $data['unit'],
            $data['telephone_no'],
            $data['mobile_no'],
            $data['location']['name'] ?? '', // flatten location
            $data['created_at'] ?? '',
        ];
    }

    public function headings(): array
    {
        return [
            'ID',
            'Customer Code',
            'IC',
            'Name',
            'Active',
            'DOB',
            'DOE',
            'Nationality',
            'ID Type',
            'Country',
            'Postal Code',
            'Address',
            'Address 2',
            'Unit',
            'Telephone No',
            'Mobile No',
            'Location',
            'Created At',
        ];
    }

    public function chunkSize(): int
    {
        return 1000;
    }
}
