import React, { useState, useEffect } from 'react';
import { X, CalendarIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { toast } from 'sonner';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

import Select2 from 'react-select';
import Swal from 'sweetalert2';

import categoryService from '@/services/categoryServices';
import remitService from '@/services/remitServices';

import { formatMoney, stripMoneyFormat, formatMoneyInput } from '../utils/numberUtils';

interface PaymentDetailsModalProps {
  transaction: {
    id: string;
    total_amount: number;
    payment?: {
      code: string;
      status: number;
      label: string;
    };
  };
  readonly?: boolean;
  onClose: () => void;
  onUpdate?: (newStatus: number) => void;
}

export function PaymentDetailsModal({ transaction, onClose, onUpdate, readonly = false }: PaymentDetailsModalProps) {
  const payableAmount = Number(transaction.total_amount || 0);

  const [date, setDate] = useState<Date>(new Date());
  const [paid, setPaid] = useState(0);
  const [balance, setBalance] = useState(0);

  const [paymentRows, setPaymentRows] = useState<any[]>([
    { row_no: 1, mode: null, amount: '' },
    { row_no: 2, mode: null, amount: '' },
  ]);

  const [settlementOptions, setSettlementOptions] = useState<any[]>([]);

  const toNumber = (value: any) => {
    if (value === '' || value === null || value === undefined) return 0;

    const numericValue =
      typeof value === 'string'
        ? parseFloat(stripMoneyFormat(value))
        : Number(value);

    return Number.isFinite(numericValue) ? numericValue : 0;
  };

  const handleModeSelection = (index: number, val: any) => {
    setPaymentRows((rows) =>
      rows.map((row, i) =>
        i === index ? { ...row, mode: val } : row
      )
    );
  };

  const handleAmountChange = (index: number, val: string) => {
    const formatted = formatMoneyInput(val);

    setPaymentRows((rows) =>
      rows.map((row, i) =>
        i === index ? { ...row, amount: formatted } : row
      )
    );
  };

  const handleAmountBlur = (index: number, val: string) => {
    const amount = toNumber(val);

    setPaymentRows((rows) =>
      rows.map((row, i) =>
        i === index
          ? { ...row, amount: amount > 0 ? formatMoney(amount, 2) : '' }
          : row
      )
    );
  };

  const loadCategoryOptions = async (category: string, setter: any) => {
    try {
      const response = await categoryService.getOptions(category);
      const rows = Array.isArray(response.data) ? response.data : [];
      setter(rows);
    } catch (error) {
      console.error(`Error loading ${category} options:`, error);
      setter([]);
    }
  };

  const loadExistingPayments = async () => {
    const res = await remitService.getPayments(transaction.id);
    const rows = Array.isArray(res.data?.data) ? res.data.data : [];

    setPaymentRows((prev) =>
      prev.map((oldRow) => {
        const found = rows.find(
          (r: any) => Number(r.row_no) === Number(oldRow.row_no)
        );

        if (!found) {
          return {
            ...oldRow,
            mode: null,
            amount: '',
          };
        }

        return {
          ...oldRow,
          mode:
            settlementOptions.find(
              (opt: any) => String(opt.value) === String(found.settlement_id)
            ) || null,
          amount: formatMoney(Number(found.paid_amount ?? 0), 2),
        };
      })
    );
  };

  useEffect(() => {
    loadCategoryOptions('SETTLEMENT', setSettlementOptions);
  }, []);

  useEffect(() => {
    if (settlementOptions.length > 0) {
      loadExistingPayments();
    }
  }, [settlementOptions]);

  useEffect(() => {
    const paidAmount = paymentRows.reduce((sum, row) => {
      return sum + toNumber(row.amount);
    }, 0);

    const roundedPaid = Math.round(paidAmount * 100) / 100;
    const roundedPayable = Math.round(payableAmount * 100) / 100;
    const roundedBalance = Math.round((roundedPayable - roundedPaid) * 100) / 100;

    setPaid(roundedPaid);
    setBalance(roundedBalance);
  }, [paymentRows, payableAmount]);

  const handleSubmit = async () => {
    const invalidRows = paymentRows.filter((row) => {
      return toNumber(row.amount) > 0 && !row.mode;
    });

    if (invalidRows.length > 0) {
      Swal.fire({
        title: 'Missing Payment Mode',
        html: 'Please select payment mode for every entered amount.',
        icon: 'error',
      });
      return;
    }

    const validPayments = paymentRows
      .filter((row) => row.mode && toNumber(row.amount) > 0)
      .map((row) => ({
        row_no: row.row_no,
        settlement_id: row.mode.value,
        settlement_name: row.mode.label,
        paid_amount: toNumber(row.amount),
      }));

    if (validPayments.length === 0) {
      toast.error('Please enter at least one payment amount');
      return;
    }

    // 0 = Pending, 1 = Partial, 2 = Full
    const finalPaymentStatus = Math.abs(balance) < 0.01 ? 2 : 1;

    try {
      await remitService.savePayments(transaction.id, {
        payment_date: date.toISOString().slice(0, 10),
        payment_status: finalPaymentStatus,
        payments: validPayments,
      });

      toast.success('Payment details updated successfully');
      onUpdate?.(finalPaymentStatus);
      onClose();
    } catch (error) {
      console.error(error);
      toast.error('Failed to update payment details');
    }
  };

  const isFullyPaid = Math.abs(balance) < 0.01;

  return (
    <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-blue-50">
        <div className="px-6 py-4 border-b border-blue-50 flex items-center justify-between bg-white">
          <h2 className="text-xl">Update Payment Details</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full">
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="px-6 pb-6 pt-2 space-y-2">
          <div className="space-y-2">
            <Label className="text-[12px] font-bold uppercase text-gray-500">Payment Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  disabled="true"
                  variant="outline"
                  className="w-full justify-start text-left font-normal h-11 bg-white border-blue-100 text-slate-600 hover:bg-blue-50/50 rounded-lg"
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-blue-500" />
                  {date ? date.toLocaleDateString('en-SG', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  }) : <span className="text-slate-400">Select Date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 border-blue-50 shadow-xl" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(newDate) => newDate && setDate(newDate)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-4 mt-4">
            <Label className="text-[12px] font-bold uppercase text-gray-500">Payment Mode</Label>

            {[0, 1].map((index) => (
              <div className="grid grid-cols-2 gap-2" key={index}>
                <div className="col-span-1">
                  <Select2
                    classNamePrefix="select"
                    placeholder="Select Payment Mode"
                    options={settlementOptions}
                    value={paymentRows[index].mode}
                    onChange={(val) => handleModeSelection(index, val)}
                    isDisabled={readonly}
                    styles={{
                      option: (base) => ({ ...base, textAlign: 'left' }),
                      singleValue: (base) => ({ ...base, textAlign: 'left' }),
                      menu: (base) => ({ ...base, textAlign: 'left' }),
                    }}
                  />
                </div>

                <div className="col-span-1">
                  <Input
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    className="h-10 text-right font-mono"
                    onChange={(e) => handleAmountChange(index, e.target.value)}
                    onBlur={(e) => handleAmountBlur(index, e.target.value)}
                    value={paymentRows[index].amount}
                    readOnly={readonly}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-100 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-blue-600 font-bold uppercase text-[11px] tracking-wider">Amount Paid</span>
              <span className="text-xl font-black text-blue-600 font-mono">{formatMoney(paid, 2)}</span>
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium uppercase text-[11px] tracking-wider">Payable Amount</span>
              <span className="text-xl font-bold font-mono">{formatMoney(payableAmount, 2)}</span>
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium uppercase text-[11px] tracking-wider">Balance</span>
              <span className="text-xl font-black font-bold text-red-600 font-mono">{formatMoney(balance, 2)}</span>
            </div>
          </div>

          <div className="mt-4 mb-4">
            <div className="flex gap-2">
              <input
                id="fullPayment"
                type="checkbox"
                checked={isFullyPaid}
                readOnly
                disabled
                className="w-5 h-5 accent-blue-600 cursor-not-allowed opacity-70"
              />
              <Label htmlFor="fullPayment" className="text-[12px] font-bold uppercase text-gray-500">
                Payment Fully Received
              </Label>
            </div>
          </div>

          {!readonly ? (
          <Button
            onClick={handleSubmit}
            className="w-full h-12 bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
          >
            SUBMIT PAYMENT
          </Button>
          ) : (
          <div className="w-full text-center p-3 rounded-lg bg-blue-50 border border-blue-200">
            <div className="text-[10px] text-gray-500 uppercase tracking-wide">
              Receipt No
            </div>
            <div className="text-lg font-bold text-blue-700 tracking-wider">
              {transaction.payment?.code || '-'}
            </div>
          </div>            
          )}
        </div>
      </Card>
    </div>
  );
}