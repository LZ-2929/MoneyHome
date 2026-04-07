import React, { useState } from 'react';
import { Check, X, CalendarIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { toast } from 'sonner';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import Select2 from 'react-select';

interface PaymentDetailsModalProps {
  transaction: {
    id: string;
    receiptNo: string;
    totalAmount: number;
    paidStatus: string;
  };
  onClose: () => void;
  onUpdate?: (newStatus: 'Received' | 'Pending') => void;
}

export function PaymentDetailsModal({ transaction, onClose, onUpdate }: PaymentDetailsModalProps) {
  const [date, setDate] = useState<Date>(new Date());
  const [paymentStatus, setPaymentStatus] = useState<'yes' | 'no'>(
    transaction.paidStatus === 'Received' ? 'yes' : 'no'
  );
  const [paymentModes, setPaymentModes] = useState({
    cash: true,
    bankTransfer: false,
  });
  const [amounts, setAmounts] = useState({
    cash: transaction.totalAmount.toFixed(2),
    bankTransfer: '0.00',
  });
  const [total, setTotal] = useState(transaction.totalAmount.toFixed(2));
  const [amount, setAmount] = useState(transaction.totalAmount.toFixed(2));

  //Service Type options
  const paymentOptions = [
    { value: 'Cash', label: 'Cash' },
    { value: 'Bank Transfer', label: 'Bank Transfer' },
    { value: 'Paynow', label: 'Paynow' },
    { value: 'Nets', label: 'Nets' },
  ];

  //Initialize state for the two rows
  const [paymentRows, setPaymentRows] = useState([
    { mode: null, amount: '' },
    { mode: null, amount: '' }
  ]);

  // 2. Define the missing selection function
  const handleModeSelection = (index: number, val: any) => {
    const newRows = [...paymentRows];
    newRows[index].mode = val;
    setPaymentRows(newRows);
  };

  // 3. Define the missing amount change function
  const handleAmountChange = (index: number, val: string) => {
    const newRows = [...paymentRows];
    newRows[index].amount = val;
    setPaymentRows(newRows);
  };

  const handleSubmit = () => {
    // Validate that at least one payment mode is selected
    if (!paymentModes.cash && !paymentModes.bankTransfer) {
      toast.error('Please select at least one payment mode');
      return;
    }

    // Validate amounts
    const totalAmount = parseFloat(amounts.cash || '0') + parseFloat(amounts.bankTransfer || '0');
    if (totalAmount <= 0) {
      toast.error('Total amount must be greater than 0');
      return;
    }

    toast.success('Payment details updated successfully');
    onUpdate?.(paymentStatus === 'yes' ? 'Received' : 'Pending');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-blue-50">
        {/* Header - White & Light Blue Theme */}
        <div className="px-6 py-4 border-b border-blue-50 flex items-center justify-between bg-white">
          <h2 className="text-xl">Update Payment Details</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full">
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="px-6 pb-6 pt-2 space-y-2">
          <Label className="text-[12px] font-bold uppercase text-gray-500">Payment Received</Label>
          <div className="flex gap-2">
            <div className="flex gap-4">
              {/* Yes Option */}
              <label
                className={`relative py-2 cursor-pointer transition-all rounded-md
                  ${paymentStatus === 'yes' ? 'ring-1 ring-blue-600' : 'bg-white'}
                `}
              >
                <input
                  type="radio"
                  name="paymentStatus"
                  value="yes"
                  className="sr-only"
                  onChange={() => setPaymentStatus('yes')}
                  checked={paymentStatus === 'yes'}
                />
                <div className="flex gap-3 items-center">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
                      ${paymentStatus === 'yes' ? 'border-blue-600' : 'border-gray-300'}
                    `}
                  >
                    {paymentStatus === 'yes' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                    )}
                  </div>
                  <span
                    className={`font-semibold ${
                      paymentStatus === 'yes' ? 'text-blue-700' : 'text-gray-600'
                    }`}
                  >
                    Yes
                  </span>
                </div>
              </label>

              {/* No Option */}
              <label
                className={`relative px-3 py-2 cursor-pointer transition-all rounded-md
                  ${paymentStatus === 'no' ? 'ring-1 ring-blue-600' : 'bg-white'}
                `}
              >
                <input
                  type="radio"
                  name="paymentStatus"
                  value="no"
                  className="sr-only"
                  onChange={() => setPaymentStatus('no')}
                  checked={paymentStatus === 'no'}
                />
                <div className="flex gap-3 items-center">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
                      ${paymentStatus === 'no' ? 'border-blue-600' : 'border-gray-300'}
                    `}
                  >
                    {paymentStatus === 'no' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                    )}
                  </div>
                  <span
                    className={`font-semibold ${
                      paymentStatus === 'no' ? 'text-blue-700' : 'text-gray-600'
                    }`}
                  >
                    No
                  </span>
                </div>
              </label>
            </div>
          </div>

          <div className="space-y-4"> <Label className="text-[12px] font-bold uppercase text-gray-500">Payment Mode</Label>
            {/* Mode 1 */}
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <Select2
                  classNamePrefix="select"
                  placeholder="Select Payment Mode"
                  options={paymentOptions}
                  onChange={(val) => handleModeSelection(0, val)}
                />
              </div>
              <div className="col-span-1">
                <Input
                  type="text"
                  placeholder="0.00"
                  className="h-10 text-right font-mono"
                  onChange={(e) => handleAmountChange(0, e.target.value)}
                />
              </div>
            </div>

            {/* Mode 2 */}
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <Select2
                  classNamePrefix="select"
                  placeholder="Select Payment Mode"
                  options={paymentOptions}
                  onChange={(val) => handleModeSelection(1, val)}
                />
              </div>
              <div className="col-span-1">
                <Input
                  type="text"
                  placeholder="0.00"
                  className="h-10 text-right font-mono"
                  onChange={(e) => handleAmountChange(1, e.target.value)}
                />
              </div>
            </div>
          </div>
          {/* 3. Summary Section */}
          <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-100 space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium uppercase text-[10px] tracking-wider">Total Amount</span>
              <span className="font-bold text-slate-400">${total}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-600 font-bold uppercase text-[10px] tracking-wider">Amount Paid</span>
              <span className="text-xl font-black text-blue-600 font-mono">${amount}</span>
            </div>
          </div>

          {/* 4. Payment Date - Popover Calendar */}
          <div className="space-y-2">
            <Label className="text-[12px] font-bold uppercase text-gray-500">Payment Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal h-11 bg-white border-blue-100 text-slate-600 hover:bg-blue-50/50 rounded-lg"
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-blue-500" />
                  {date ? date.toLocaleDateString('en-SG', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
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

          {/* 5. Submit Button */}
          <Button 
            onClick={handleSubmit}
            className="w-full h-12 bg-gradient-to-r from-[#42A5F5] to-[#1E88E5] hover:from-[#1E88E5] hover:to-[#1976D2] text-white shadow-lg hover:shadow-xl transition-all duration-200"
          >
            SUBMIT PAYMENT
          </Button>
        </div>
      </Card>
    </div>
  );
}