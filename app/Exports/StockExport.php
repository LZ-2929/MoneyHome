<?php

namespace App\Exports;

use App\Http\Resources\StockResource;

use App\Models\Stocks;
use App\Models\Category;

use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithChunkReading;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class StockExport implements FromQuery, WithMapping, WithChunkReading, WithHeadings
{
    /**
    * @return \Illuminate\Support\Collection
    */
    protected int $rowNo = 0;

    public function query()
    {
        return Stocks::query()
            ->with([
                'sellCurrency:id,code',
                'buyCurrency:id,code',
            ])
            ->orderBy('id', 'desc');
    }

    public function map($stock): array
    {
        $data = (new StockResource($stock))->resolve();

        $this->rowNo++;

        $statusLabel = match ((int) $data['status']) {
            0 => 'Pending',
            1 => 'Open',
            2 => 'Closed',
            default => 'Unknown',
        };


        return [
            $this->rowNo, //$data['id'],
            $data['purchased_date'],
            $data['stock_code'],
            $data['agent_name'],
            $data['sell_currency_code'] ?? '',
            $data['sell_amount'],
            $data['buy_currency_code'] ?? '',
            $data['buy_amount'],
            $data['buy_rate'],
            $data['balance'],
            $statusLabel, //$data['status'],
            $data['created_at'] ?? '',
        ];
    }

    public function headings(): array
    {
        return [
            'ID',
            'Purchased Date',
            'Stock Code',
            'Agent',
            'Sell Currency',
            'Sell Amount',
            'Buy Currency',
            'Buy Amount',
            'Buy Rate',
            'Balance',
            'Status',
            'Created At',
        ];
    }

    public function chunkSize(): int
    {
        return 1000;
    }    
}
