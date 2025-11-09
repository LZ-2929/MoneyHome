import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

export function BuySell() {
  const handleReset = () => {
    // Reset form logic here
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-sidebar-foreground">Buy / Sell Entry</h1>
        </div>
        <div className="text-sm text-red-600">
          Point 0 to be Expense Tran Transactions
        </div>
      </div>

      {/* Searched By Section */}
      <div className="mb-8">
        <div className="mb-3">
          <span className="text-sm text-muted-foreground">Searched by</span>
        </div>
        <div className="grid grid-cols-3 gap-4 max-w-3xl">
          <div>
            <Label htmlFor="transaction-no">Voucher No</Label>
            <Input 
              id="transaction-no" 
              defaultValue="2024" 
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="location">Location</Label>
            <Input 
              id="location" 
              defaultValue="CBS" 
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="date">Date</Label>
            <Input 
              id="date" 
              type="date"
              defaultValue="2024-10-20" 
              className="mt-2"
            />
          </div>
        </div>
      </div>

      {/* Main Form Grid */}
      <div className="grid grid-cols-2 gap-12">
        {/* Left Column - Customer Details */}
        <div>
          <h2 className="text-sidebar-foreground mb-6">Customer Details</h2>
          
          <div className="space-y-4">
            {/* Customer Code */}
            <div>
              <Label htmlFor="customer-code">Customer Code *</Label>
              <Select>
                <SelectTrigger id="customer-code" className="mt-2">
                  <SelectValue placeholder="CODES" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="code1">CODE001</SelectItem>
                  <SelectItem value="code2">CODE002</SelectItem>
                  <SelectItem value="code3">CODE003</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Customer */}
            <div>
              <Label htmlFor="customer">Customer</Label>
              <Input 
                id="customer"
                placeholder="Customer Details"
                className="mt-2"
              />
            </div>

            {/* P/No / Nric */}
            <div>
              <Label htmlFor="nric">P/No / Nric *</Label>
              <Input 
                id="nric"
                placeholder=""
                className="mt-2"
              />
            </div>

            {/* Birth Date */}
            <div>
              <Label htmlFor="birth-date">Birth Date</Label>
              <Input 
                id="birth-date"
                type="date"
                placeholder=""
                className="mt-2"
              />
            </div>

            {/* Nationality */}
            <div>
              <Label htmlFor="nationality-select">Nationality</Label>
              <Select>
                <SelectTrigger id="nationality-select" className="mt-2">
                  <SelectValue placeholder="Select Nationality" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="singapore">Singaporean</SelectItem>
                  <SelectItem value="malaysia">Malaysian</SelectItem>
                  <SelectItem value="indonesia">Indonesian</SelectItem>
                  <SelectItem value="philippines">Filipino</SelectItem>
                  <SelectItem value="india">Indian</SelectItem>
                  <SelectItem value="china">Chinese</SelectItem>
                  <SelectItem value="thailand">Thai</SelectItem>
                  <SelectItem value="vietnam">Vietnamese</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Contacts */}
            <div>
              <Label htmlFor="contacts">Contacts *</Label>
              <Input 
                id="contacts"
                placeholder=""
                className="mt-2"
              />
            </div>

            {/* Remarks */}
            <div>
              <Label htmlFor="remarks">Remarks</Label>
              <Input 
                id="remarks"
                placeholder=""
                className="mt-2"
              />
            </div>

            {/* Mode of Payment */}
            <div>
              <Label htmlFor="payment-mode">Mode of Payment</Label>
              <Select>
                <SelectTrigger id="payment-mode" className="mt-2">
                  <SelectValue placeholder="CASH" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">CASH</SelectItem>
                  <SelectItem value="card">CARD</SelectItem>
                  <SelectItem value="bank-transfer">BANK TRANSFER</SelectItem>
                  <SelectItem value="cheque">CHEQUE</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Right Column - Customer Balance */}
        <div>
          <h2 className="text-sidebar-foreground mb-6">Customer Balance</h2>
          
          <div className="space-y-4">
            {/* Country */}
            <div>
              <Label htmlFor="country">Country *</Label>
              <Select>
                <SelectTrigger id="country" className="mt-2">
                  <SelectValue placeholder="Select Country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="singapore">Singapore</SelectItem>
                  <SelectItem value="malaysia">Malaysia</SelectItem>
                  <SelectItem value="indonesia">Indonesia</SelectItem>
                  <SelectItem value="thailand">Thailand</SelectItem>
                  <SelectItem value="philippines">Philippines</SelectItem>
                  <SelectItem value="india">India</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Postal Code */}
            <div>
              <Label htmlFor="postal-code">Postal Code *</Label>
              <Input 
                id="postal-code"
                placeholder=""
                className="mt-2"
              />
            </div>

            {/* Province/No. */}
            <div>
              <Label htmlFor="province">Province/No. *</Label>
              <Input 
                id="province"
                placeholder=""
                className="mt-2"
              />
            </div>

            {/* Address */}
            <div>
              <Label htmlFor="address">Address *</Label>
              <Input 
                id="address"
                placeholder=""
                className="mt-2"
              />
            </div>

            {/* Address 2 */}
            <div>
              <Label htmlFor="address2">Address 2</Label>
              <Input 
                id="address2"
                placeholder=""
                className="mt-2"
              />
            </div>

            {/* GST No */}
            <div>
              <Label htmlFor="unit-no">Unit No</Label>
              <Input 
                id="unit-no"
                placeholder=""
                className="mt-2"
              />
            </div>

            {/* Mc Type */}
            <div>
              <Label htmlFor="mc-type">Mc Type</Label>
              <Input 
                id="mc-type"
                placeholder=""
                className="mt-2"
              />
            </div>

            {/* Identifier Type */}
            <div>
              <Label htmlFor="identifier-type">Identifier Type</Label>
              <Select>
                <SelectTrigger id="identifier-type" className="mt-2">
                  <SelectValue placeholder="Select Identifier Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nric">NRIC</SelectItem>
                  <SelectItem value="passport">Passport</SelectItem>
                  <SelectItem value="fin">FIN</SelectItem>
                  <SelectItem value="work-permit">Work Permit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* DOE */}
            <div>
              <Label htmlFor="doe">DOE</Label>
              <Input 
                id="doe"
                placeholder=""
                className="mt-2"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Buy Sell Transaction Section */}
      <div className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-sidebar-foreground">Buy Sell Transaction</h2>
        </div>

        {/* Transaction Table Header */}
        <div className="bg-gray-50 border border-gray-200 rounded-t-lg">
          <div className="grid grid-cols-[50px_120px_150px_1fr_120px_120px_120px_120px] gap-4 p-3">
            <div className="text-sm">#</div>
            <div className="text-sm">Type</div>
            <div className="text-sm">Currency</div>
            <div className="text-sm">Description</div>
            <div className="text-sm">F.Amount</div>
            <div className="text-sm">Rate</div>
            <div className="text-sm">Conv.Rate</div>
            <div className="text-sm">L.Amount</div>
          </div>
        </div>

        {/* Transaction Input Row */}
        <div className="border-x border-b border-gray-200 p-4 mb-6">
          <div className="grid grid-cols-[120px_150px_1fr_120px_120px_120px_120px] gap-4 mb-4">
            <div>
              <Label htmlFor="txn-type" className="text-xs">Type</Label>
              <Select>
                <SelectTrigger id="txn-type" className="mt-1 h-9">
                  <SelectValue placeholder="Buy" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="buy">Buy</SelectItem>
                  <SelectItem value="sell">Sell</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="txn-currency" className="text-xs text-cyan-500">Currency</Label>
              <Input 
                id="txn-currency"
                placeholder="Currency"
                className="mt-1 h-9"
              />
            </div>
            <div>
              <Label htmlFor="txn-description" className="text-xs">Description</Label>
              <Input 
                id="txn-description"
                placeholder="Description"
                className="mt-1 h-9"
              />
            </div>
            <div>
              <Label htmlFor="txn-famount" className="text-xs">F.Amount</Label>
              <Input 
                id="txn-famount"
                placeholder="F.Amount"
                className="mt-1 h-9"
              />
            </div>
            <div>
              <Label htmlFor="txn-rate" className="text-xs">Rate</Label>
              <Input 
                id="txn-rate"
                placeholder="Rate"
                className="mt-1 h-9"
              />
            </div>
            <div>
              <Label htmlFor="txn-convrate" className="text-xs">Conv.Rate</Label>
              <Input 
                id="txn-convrate"
                placeholder="Conversion Rate"
                className="mt-1 h-9"
              />
            </div>
            <div>
              <Label htmlFor="txn-lamount" className="text-xs">L.Amount</Label>
              <Input 
                id="txn-lamount"
                placeholder="L.Amount"
                className="mt-1 h-9"
              />
            </div>
          </div>

          {/* Average Deal and Stock */}
          <div className="grid grid-cols-2 gap-4 max-w-md mb-6">
            <div>
              <Label htmlFor="average-deal" className="text-xs">Average Deal</Label>
              <Input 
                id="average-deal"
                placeholder=""
                className="mt-1 h-9"
              />
            </div>
            <div>
              <Label htmlFor="stock" className="text-xs">Stock</Label>
              <Input 
                id="stock"
                placeholder=""
                className="mt-1 h-9"
              />
            </div>
          </div>

          {/* Total Transactions Section */}
          <div className="flex items-center gap-4 mb-4">
            <Label className="text-sm">Total Transactions</Label>
            <Input className="w-20 h-9" placeholder="0" />
            <Label className="text-sm">Cash Buy</Label>
            <Input className="w-32 h-9" placeholder="SGD" />
            <Label className="text-sm">Last Sell</Label>
            <Input className="w-32 h-9" placeholder="SGD" />
          </div>

          {/* Total */}
          <div className="flex items-center gap-4 mb-6">
            <Label className="text-sm">Total</Label>
            <Input className="w-48 h-9" placeholder="Enter Total" />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 justify-end">
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
              Add
            </Button>
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
              Clear
            </Button>
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
              Delete
            </Button>
          </div>
        </div>

        {/* Bottom Action Buttons */}
        <div className="flex gap-3 justify-end">
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
            Clear
          </Button>
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}
