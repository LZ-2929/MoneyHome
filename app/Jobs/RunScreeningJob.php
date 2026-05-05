<?php

namespace App\Jobs;

// use Illuminate\Foundation\Queue\Queueable;

use App\Models\Remits;
use App\Models\Screening;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class RunScreeningJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $remitId;
    protected $isBene; // null = both, 0 = customer, 1 = beneficiary

    /**
     * Create a new job instance.
     */
    // 0 = customer only
    // 1 = beneficiary only
    public function __construct(int $remitId, ?int $isBene = null)
    {
        $this->remitId = $remitId;
        $this->isBene = $isBene;
    }

    public function tries(): int
    {
        return config('screening.tries');
    }

    public function backoff(): int
    {
        return config('screening.backoff');
    }   

    /**
     * Execute the job.
     */
    public function handle(): void
    {   
        //KIV this part!! for status
        // 0 = pending / not started
        // 1 = clean / approved
        // 2 = review required
        // 3 = rejected / blocked
        // 4 = failed API
        // 5 = processing

        // if ($hasSanction) {
        //   $status = 3;
        // } elseif ($hasMatch) {
        //   $status = 2;
        // } else {
        //   $status = 1;
        // }
        
        $remit = Remits::find($this->remitId);
        if (!$remit) return;

        if ($this->isBene === null || (int) $this->isBene === 0) {
            $this->processScreening($remit, $remit->customer_screening_result_id, 'customer_screening');
        }
        
        if ($this->isBene === null || (int) $this->isBene === 1) {
            $this->processScreening($remit, $remit->beneficiary_screening_result_id, 'beneficiary_screening');
        }
        // $this->processScreening($remit, $remit->customer_screening_result_id, 'customer_screening');
        // $this->processScreening($remit, $remit->beneficiary_screening_result_id, 'beneficiary_screening');

    }

    private function processScreening(Remits $remit, ?int $screeningId, string $remitStatusColumn): void
    {
        if (!$screeningId) {
            $remit->update([
                $remitStatusColumn => 4, // failed
            ]);

            return;
        }

        $screening = Screening::find($screeningId);

        if (!$screening) {
            $remit->update([
                $remitStatusColumn => 4, // failed
            ]);

            return;
        }

        try {
            // Later need replace this with actual API call
            // $apiResult = app(ScreeningService::class)->check($screening);
            $isCorporate = (int) $screening->screening_type_id === 1;

            $apiResult = [
                'hit_count' => 0,
                'category' => null,
                'result_text' => 'No match found in API',
            ];

            $status = $this->determineStatus($apiResult);

            $screening->update([
                'status' => 0,
                'status' => $status,
                'category' => $apiResult['category'] ?? null,
                'result_text' => $apiResult['result_text'] ?? null,
                'response_payload' => $apiResult,
                'screened_at' => now(),
                'provider' => 'MOCK',
                'updated_by' => null,
            ]);

            $remit->update([
                $remitStatusColumn => $status,
            ]);

        } catch (\Throwable $e) {
            $screening->update([
                'status' => 4,
                'error_message' => $e->getMessage(),
                'screened_at' => now(),
            ]);

            $remit->update([
                $remitStatusColumn => 4,
            ]);

            throw $e;
        }
    }


    public function failed(\Throwable $e): void
    {
        $remit = Remits::find($this->remitId);

        if (!$remit) {
            return;
        }
        
        $updates = [];

        if ($this->isBene === null || (int) $this->isBene === 0) {
            if ((int) $remit->customer_screening === 5) {
            $updates['customer_screening'] = 4;
            }
        }

        if ($this->isBene === null || (int) $this->isBene === 1) {
            if ((int) $remit->beneficiary_screening === 5) {
            $updates['beneficiary_screening'] = 4;
            }
        }

        if (!empty($updates)) {
            $remit->update($updates);
        }        
        // $remit->update([
        //     'customer_screening' => $remit->customer_screening == 5 ? 4 : $remit->customer_screening,
        //     'beneficiary_screening' => $remit->beneficiary_screening == 5 ? 4 : $remit->beneficiary_screening,
        // ]);
    }


    private function determineStatus(array $apiResult): int
    {
        $hitCount = (int) ($apiResult['hit_count'] ?? 0);
        $category = strtoupper((string) ($apiResult['category'] ?? ''));

        if ($hitCount === 0 && $category === '') {
            return 1; // clean / approved
        }

        if (str_contains($category, 'SANCTION')) {
            return 3; // rejected / blocked
        }

        return 2; // review required
    }

}
