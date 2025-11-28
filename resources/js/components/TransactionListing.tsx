import React, { useState, useMemo } from 'react';
import { Search, Download, FileCheck, CheckCircle, FileText, RotateCw, Check, Calendar, Printer, X } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';

interface Transaction {
  id: string;
  txnPost: {
    paid: boolean;
    paymentHistory: string;
    fileNo: string;
  };
  txnDate: string;
  txnTime: string;
  txnNo: string;
  receiptNo: string;
  fromAccount: string;
  payee: string;
  originator: string;
  caAccountAmount: {
    caiNumber: string;
    sgdAmount: string;
    sgdAmountNumeric: number;
    location: string;
    account?: string;
  };
  agentDetails: {
    type: string;
    agentCode: string;
    account: string;
    isBSI?: boolean; // Flag to indicate if agent is under BSI
  };
  transStatus: string;
}

// Mock transaction data
const mockTransactions: Transaction[] = [
  {
    id: '1',
    txnPost: {
      paid: true,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '09:15 AM',
    txnNo: '130305',
    receiptNo: 'LIBRARY 27 @ Impressions**',
    fromAccount: 'ISLAND EMAS GROUP-CENTRAL SGD RECEIVER-ISLAND EMAS',
    payee: 'BANK CENTRAL ASIA-RECEIVERS\nINR ₹',
    originator: '123463',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000776',
      sgdAmount: 'SGD 7,228.33',
      sgdAmountNumeric: 7228.33,
      location: '(Primary-Centre)',
      account: 'Account: 5737.43'
    },
    agentDetails: {
      type: 'Asia - APJ',
      agentCode: 'Agent/Code : BSI-001',
      account: 'Account : 5737.43',
      isBSI: true
    },
    transStatus: 'Processing'
  },
  {
    id: '2',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '10:30 AM',
    txnNo: '130306',
    receiptNo: 'LIBRARY 00 - Impressions**',
    fromAccount: 'ISLAND EMAS-35-IND-EMAS\nBP',
    payee: 'INDIA BASAGATHA ASRAMALAYA-RECEIVERS\nINR ₹',
    originator: '123463',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000776',
      sgdAmount: 'SGD 7,228.33',
      sgdAmountNumeric: 7228.33,
      location: '(Primary-Centre)',
      account: 'Account: 5737.43'
    },
    agentDetails: {
      type: 'Loan - MV',
      agentCode: 'Agent/Code : L00',
      account: 'Account : 5737.43',
      isBSI: false
    },
    transStatus: 'Processing'
  },
  {
    id: '3',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '28/10/2025',
    txnTime: '11:45 AM',
    txnNo: '130307',
    receiptNo: 'TRANGLO - Express Transfer',
    fromAccount: 'TRANGLO PTE LTD-CENTRAL RECEIVER',
    payee: 'MAYBANK MALAYSIA-RECEIVERS\nMYR RM',
    originator: '145678',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000777',
      sgdAmount: 'SGD 15,500.00',
      sgdAmountNumeric: 15500.00,
      location: '(Primary-Centre)',
      account: 'Account: 8234.12'
    },
    agentDetails: {
      type: 'Malaysia - MY',
      agentCode: 'Agent/Code : BSI-002',
      account: 'Account : 8234.12',
      isBSI: true
    },
    transStatus: 'Processing'
  },
  {
    id: '4',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '08:20 AM',
    txnNo: '130308',
    receiptNo: 'XPRESS GROUP - Regular',
    fromAccount: 'XPRESS GROUP PTE LTD-SGD ACCOUNT',
    payee: 'BDO UNIBANK-RECEIVERS\nPHP ₱',
    originator: '234567',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000778',
      sgdAmount: 'SGD 850.00',
      sgdAmountNumeric: 850.00,
      location: '(Branch-East)',
      account: 'Account: 2341.56'
    },
    agentDetails: {
      type: 'Philippines - PH',
      agentCode: 'Agent/Code : P12',
      account: 'Account : 2341.56',
      isBSI: false
    },
    transStatus: 'Pending'
  },
  {
    id: '5',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '27/10/2025',
    txnTime: '02:15 PM',
    txnNo: '130309',
    receiptNo: 'ATT REMIT - Express',
    fromAccount: 'ATT REMIT PTE LTD-MAIN RECEIVER',
    payee: 'BANGKOK BANK-RECEIVERS\nTHB ฿',
    originator: '345678',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000779',
      sgdAmount: 'SGD 12,300.50',
      sgdAmountNumeric: 12300.50,
      location: '(Primary-Centre)',
      account: 'Account: 6543.21'
    },
    agentDetails: {
      type: 'Thailand - TH',
      agentCode: 'Agent/Code : BSI-003',
      account: 'Account : 6543.21',
      isBSI: true
    },
    transStatus: 'Processing'
  },
  {
    id: '6',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '09:50 AM',
    txnNo: '130310',
    receiptNo: 'GLOBAL REMITTANCE - Standard',
    fromAccount: 'GLOBAL REMITTANCE PTE LTD-RECEIVER',
    payee: 'ICBC CHINA-RECEIVERS\nCNY ¥',
    originator: '456789',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000780',
      sgdAmount: 'SGD 25,000.00',
      sgdAmountNumeric: 25000.00,
      location: '(Primary-Centre)',
      account: 'Account: 9876.54'
    },
    agentDetails: {
      type: 'China - CN',
      agentCode: 'Agent/Code : C15',
      account: 'Account : 9876.54'
    },
    transStatus: 'Processing'
  },
  {
    id: '7',
    txnPost: {
      paid: true,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '28/10/2025',
    txnTime: '01:30 PM',
    txnNo: '130311',
    receiptNo: 'PT JASA - Quick Transfer',
    fromAccount: 'PT JASA KEMBAR KILAT-IDR ACCOUNT',
    payee: 'MANDIRI BANK-RECEIVERS\nIDR Rp',
    originator: '567890',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000781',
      sgdAmount: 'SGD 4,200.75',
      sgdAmountNumeric: 4200.75,
      location: '(Branch-West)',
      account: 'Account: 3456.78'
    },
    agentDetails: {
      type: 'Indonesia - ID',
      agentCode: 'Agent/Code : I20',
      account: 'Account : 3456.78'
    },
    transStatus: 'Completed'
  },
  {
    id: '8',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '10:00 AM',
    txnNo: '130312',
    receiptNo: 'WORLDASIA - Employment Transfer',
    fromAccount: 'WORLDASIA EMPLOYMENT PTE LTD',
    payee: 'STATE BANK INDIA-RECEIVERS\nINR ₹',
    originator: '678901',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000782',
      sgdAmount: 'SGD 3,650.00',
      sgdAmountNumeric: 3650.00,
      location: '(Primary-Centre)',
      account: 'Account: 4567.89'
    },
    agentDetails: {
      type: 'India - IN',
      agentCode: 'Agent/Code : I05',
      account: 'Account : 4567.89'
    },
    transStatus: 'Pending'
  },
  {
    id: '9',
    txnPost: {
      paid: true,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '26/10/2025',
    txnTime: '03:45 PM',
    txnNo: '130313',
    receiptNo: 'OCEAN OIL - Corporate Transfer',
    fromAccount: 'OCEAN OIL SHIP MANAGEMENT-CORPORATE',
    payee: 'VIETCOMBANK-RECEIVERS\nVND ₫',
    originator: '789012',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000783',
      sgdAmount: 'SGD 18,750.25',
      sgdAmountNumeric: 18750.25,
      location: '(Primary-Centre)',
      account: 'Account: 7890.12'
    },
    agentDetails: {
      type: 'Vietnam - VN',
      agentCode: 'Agent/Code : V18',
      account: 'Account : 7890.12'
    },
    transStatus: 'Completed'
  },
  {
    id: '10',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '11:15 AM',
    txnNo: '130314',
    receiptNo: 'CASH CUSTOMER - Walk-in',
    fromAccount: 'CASH CUSTOMERS-COUNTER SERVICE',
    payee: 'DUTCH BANGLA BANK-RECEIVERS\nBDT ৳',
    originator: '890123',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000784',
      sgdAmount: 'SGD 1,500.00',
      sgdAmountNumeric: 1500.00,
      location: '(Branch-Central)',
      account: 'Account: 1234.56'
    },
    agentDetails: {
      type: 'Bangladesh - BD',
      agentCode: 'Agent/Code : B03',
      account: 'Account : 1234.56'
    },
    transStatus: 'Processing'
  },
  {
    id: '11',
    txnPost: {
      paid: true,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '28/10/2025',
    txnTime: '04:20 PM',
    txnNo: '130315',
    receiptNo: 'TRANGLO - Fast Track',
    fromAccount: 'TRANGLO PTE LTD-EXPRESS SERVICE',
    payee: 'KBZ BANK MYANMAR-RECEIVERS\nMMK K',
    originator: '901234',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000785',
      sgdAmount: 'SGD 580.50',
      sgdAmountNumeric: 580.50,
      location: '(Primary-Centre)',
      account: 'Account: 2345.67'
    },
    agentDetails: {
      type: 'Myanmar - MM',
      agentCode: 'Agent/Code : M30',
      account: 'Account : 2345.67'
    },
    transStatus: 'Completed'
  },
  {
    id: '12',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '08:45 AM',
    txnNo: '130316',
    receiptNo: 'XPRESS GROUP - Priority',
    fromAccount: 'XPRESS GROUP PTE LTD-PRIORITY SERVICE',
    payee: 'UNION BANK PHILIPPINES-RECEIVERS\nPHP ₱',
    originator: '012345',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000786',
      sgdAmount: 'SGD 9,200.00',
      sgdAmountNumeric: 9200.00,
      location: '(Branch-North)',
      account: 'Account: 3456.78'
    },
    agentDetails: {
      type: 'Philippines - PH',
      agentCode: 'Agent/Code : P22',
      account: 'Account : 3456.78'
    },
    transStatus: 'Pending'
  },
  {
    id: '13',
    txnPost: {
      paid: true,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '27/10/2025',
    txnTime: '12:00 PM',
    txnNo: '130317',
    receiptNo: 'ISLAND EMAS - Premium',
    fromAccount: 'ISLAND EMAS GROUP-PREMIUM SERVICE',
    payee: 'CIMB BANK MALAYSIA-RECEIVERS\nMYR RM',
    originator: '112233',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000787',
      sgdAmount: 'SGD 22,100.00',
      sgdAmountNumeric: 22100.00,
      location: '(Primary-Centre)',
      account: 'Account: 6789.01'
    },
    agentDetails: {
      type: 'Malaysia - MY',
      agentCode: 'Agent/Code : M33',
      account: 'Account : 6789.01'
    },
    transStatus: 'Completed'
  },
  {
    id: '14',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '02:30 PM',
    txnNo: '130318',
    receiptNo: 'ATT REMIT - Regular',
    fromAccount: 'ATT REMIT PTE LTD-STANDARD SERVICE',
    payee: 'KASIKORN BANK-RECEIVERS\nTHB ฿',
    originator: '223344',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000788',
      sgdAmount: 'SGD 6,750.50',
      sgdAmountNumeric: 6750.50,
      location: '(Branch-South)',
      account: 'Account: 4567.89'
    },
    agentDetails: {
      type: 'Thailand - TH',
      agentCode: 'Agent/Code : T16',
      account: 'Account : 4567.89'
    },
    transStatus: 'Processing'
  },
  {
    id: '15',
    txnPost: {
      paid: true,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '25/10/2025',
    txnTime: '10:10 AM',
    txnNo: '130319',
    receiptNo: 'GLOBAL REMITTANCE - Express',
    fromAccount: 'GLOBAL REMITTANCE PTE LTD-EXPRESS',
    payee: 'CHINA CONSTRUCTION BANK-RECEIVERS\nCNY ¥',
    originator: '334455',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000789',
      sgdAmount: 'SGD 30,000.00',
      sgdAmountNumeric: 30000.00,
      location: '(Primary-Centre)',
      account: 'Account: 8901.23'
    },
    agentDetails: {
      type: 'China - CN',
      agentCode: 'Agent/Code : C28',
      account: 'Account : 8901.23'
    },
    transStatus: 'Completed'
  },
  {
    id: '16',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '01:15 PM',
    txnNo: '130320',
    receiptNo: 'PT JASA - Standard',
    fromAccount: 'PT JASA KEMBAR KILAT-STANDARD',
    payee: 'BRI BANK-RECEIVERS\nIDR Rp',
    originator: '445566',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000790',
      sgdAmount: 'SGD 2,850.75',
      sgdAmountNumeric: 2850.75,
      location: '(Branch-East)',
      account: 'Account: 5678.90'
    },
    agentDetails: {
      type: 'Indonesia - ID',
      agentCode: 'Agent/Code : I14',
      account: 'Account : 5678.90'
    },
    transStatus: 'Pending'
  },
  {
    id: '17',
    txnPost: {
      paid: true,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '28/10/2025',
    txnTime: '03:00 PM',
    txnNo: '130321',
    receiptNo: 'WORLDASIA - Regular Transfer',
    fromAccount: 'WORLDASIA EMPLOYMENT PTE LTD-REGULAR',
    payee: 'HDFC BANK-RECEIVERS\nINR ₹',
    originator: '556677',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000791',
      sgdAmount: 'SGD 11,400.00',
      sgdAmountNumeric: 11400.00,
      location: '(Primary-Centre)',
      account: 'Account: 7890.12'
    },
    agentDetails: {
      type: 'India - IN',
      agentCode: 'Agent/Code : I09',
      account: 'Account : 7890.12'
    },
    transStatus: 'Completed'
  },
  {
    id: '18',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '09:30 AM',
    txnNo: '130322',
    receiptNo: 'OCEAN OIL - Standard',
    fromAccount: 'OCEAN OIL SHIP MANAGEMENT-STANDARD',
    payee: 'TECHCOMBANK-RECEIVERS\nVND ₫',
    originator: '667788',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000792',
      sgdAmount: 'SGD 14,200.50',
      sgdAmountNumeric: 14200.50,
      location: '(Branch-West)',
      account: 'Account: 1234.56'
    },
    agentDetails: {
      type: 'Vietnam - VN',
      agentCode: 'Agent/Code : V24',
      account: 'Account : 1234.56'
    },
    transStatus: 'Processing'
  },
  {
    id: '19',
    txnPost: {
      paid: true,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '26/10/2025',
    txnTime: '11:30 AM',
    txnNo: '130323',
    receiptNo: 'CASH CUSTOMER - Counter',
    fromAccount: 'CASH CUSTOMERS-WALK-IN SERVICE',
    payee: 'BRAC BANK-RECEIVERS\nBDT ৳',
    originator: '778899',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000793',
      sgdAmount: 'SGD 1,950.00',
      sgdAmountNumeric: 1950.00,
      location: '(Branch-Central)',
      account: 'Account: 2345.67'
    },
    agentDetails: {
      type: 'Bangladesh - BD',
      agentCode: 'Agent/Code : B07',
      account: 'Account : 2345.67'
    },
    transStatus: 'Completed'
  },
  {
    id: '20',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '04:00 PM',
    txnNo: '130324',
    receiptNo: 'TRANGLO - Premium Service',
    fromAccount: 'TRANGLO PTE LTD-PREMIUM',
    payee: 'CB BANK MYANMAR-RECEIVERS\nMMK K',
    originator: '889900',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000794',
      sgdAmount: 'SGD 720.00',
      sgdAmountNumeric: 720.00,
      location: '(Primary-Centre)',
      account: 'Account: 3456.78'
    },
    agentDetails: {
      type: 'Myanmar - MM',
      agentCode: 'Agent/Code : M35',
      account: 'Account : 3456.78'
    },
    transStatus: 'Pending'
  },
  {
    id: '21',
    txnPost: {
      paid: true,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '27/10/2025',
    txnTime: '01:45 PM',
    txnNo: '130325',
    receiptNo: 'XPRESS GROUP - Express',
    fromAccount: 'XPRESS GROUP PTE LTD-EXPRESS SERVICE',
    payee: 'METROBANK PHILIPPINES-RECEIVERS\nPHP ₱',
    originator: '990011',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000795',
      sgdAmount: 'SGD 16,800.00',
      sgdAmountNumeric: 16800.00,
      location: '(Primary-Centre)',
      account: 'Account: 4567.89'
    },
    agentDetails: {
      type: 'Philippines - PH',
      agentCode: 'Agent/Code : P19',
      account: 'Account : 4567.89'
    },
    transStatus: 'Completed'
  },
  {
    id: '22',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '10:45 AM',
    txnNo: '130326',
    receiptNo: 'ISLAND EMAS - Standard',
    fromAccount: 'ISLAND EMAS GROUP-STANDARD SERVICE',
    payee: 'PUBLIC BANK MALAYSIA-RECEIVERS\nMYR RM',
    originator: '001122',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000796',
      sgdAmount: 'SGD 13,500.75',
      sgdAmountNumeric: 13500.75,
      location: '(Branch-North)',
      account: 'Account: 5678.90'
    },
    agentDetails: {
      type: 'Malaysia - MY',
      agentCode: 'Agent/Code : M27',
      account: 'Account : 5678.90'
    },
    transStatus: 'Processing'
  },
  {
    id: '23',
    txnPost: {
      paid: true,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '28/10/2025',
    txnTime: '02:15 PM',
    txnNo: '130327',
    receiptNo: 'ATT REMIT - Express Priority',
    fromAccount: 'ATT REMIT PTE LTD-EXPRESS PRIORITY',
    payee: 'SIAM COMMERCIAL BANK-RECEIVERS\nTHB ฿',
    originator: '112244',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000797',
      sgdAmount: 'SGD 19,300.00',
      sgdAmountNumeric: 19300.00,
      location: '(Primary-Centre)',
      account: 'Account: 6789.01'
    },
    agentDetails: {
      type: 'Thailand - TH',
      agentCode: 'Agent/Code : T11',
      account: 'Account : 6789.01'
    },
    transStatus: 'Completed'
  },
  {
    id: '24',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '03:30 PM',
    txnNo: '130328',
    receiptNo: 'GLOBAL REMITTANCE - Priority',
    fromAccount: 'GLOBAL REMITTANCE PTE LTD-PRIORITY',
    payee: 'BANK OF CHINA-RECEIVERS\nCNY ¥',
    originator: '223355',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000798',
      sgdAmount: 'SGD 28,500.00',
      sgdAmountNumeric: 28500.00,
      location: '(Primary-Centre)',
      account: 'Account: 7890.12'
    },
    agentDetails: {
      type: 'China - CN',
      agentCode: 'Agent/Code : C21',
      account: 'Account : 7890.12'
    },
    transStatus: 'Pending'
  },
  {
    id: '25',
    txnPost: {
      paid: true,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '24/10/2025',
    txnTime: '09:00 AM',
    txnNo: '130329',
    receiptNo: 'PT JASA - Express',
    fromAccount: 'PT JASA KEMBAR KILAT-EXPRESS',
    payee: 'BNI BANK-RECEIVERS\nIDR Rp',
    originator: '334466',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000799',
      sgdAmount: 'SGD 5,600.50',
      sgdAmountNumeric: 5600.50,
      location: '(Branch-South)',
      account: 'Account: 8901.23'
    },
    agentDetails: {
      type: 'Indonesia - ID',
      agentCode: 'Agent/Code : I18',
      account: 'Account : 8901.23'
    },
    transStatus: 'Completed'
  },
  {
    id: '26',
    txnPost: {
      paid: false,
      paymentHistory: 'Payment History',
      fileNo: 'File No.'
    },
    txnDate: '29/10/2025',
    txnTime: '11:50 AM',
    txnNo: '130330',
    receiptNo: 'WORLDASIA - Priority Transfer',
    fromAccount: 'WORLDASIA EMPLOYMENT-PRIORITY',
    payee: 'AXIS BANK-RECEIVERS\nINR ₹',
    originator: '445577',
    caAccountAmount: {
      caiNumber: 'CAI: 40,00000800',
      sgdAmount: 'SGD 8,900.00',
      sgdAmountNumeric: 8900.00,
      location: '(Primary-Centre)',
      account: 'Account: 9012.34'
    },
    agentDetails: {
      type: 'India - IN',
      agentCode: 'Agent/Code : I12',
      account: 'Account : 9012.34'
    },
    transStatus: 'Processing'
  }
];

interface Filters {
  transNo: string;
  receiptNo: string;
  cardCode: string;
  crossNric: string;
  docName: string;
  fromDate: string;
  toDate: string;
  date: string;
  currency: string;
  status: string;
  bulkUpds: string;
  user: string;
  paymentDetails: string;
  amount: string;
  noteBankAcc: string;
  originator: string;
  remittanceUntagged: boolean;
  isSuspicious: boolean;
  paymentStatus: string;
  indicateData: boolean;
}

export function TransactionListing() {
  const [selectedTransactions, setSelectedTransactions] = useState<string[]>([]);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [confirmPost, setConfirmPost] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    transNo: '',
    receiptNo: '',
    cardCode: '',
    crossNric: '',
    docName: '',
    fromDate: '',
    toDate: '',
    date: '',
    currency: '',
    status: '',
    bulkUpds: '',
    user: '',
    paymentDetails: '',
    amount: '',
    noteBankAcc: '',
    originator: '',
    remittanceUntagged: false,
    isSuspicious: false,
    paymentStatus: '',
    indicateData: false
  });

  const complianceThreshold = 5000;

  const handleFilterChange = (field: string, value: any) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleSelectTransaction = (id: string) => {
    setSelectedTransactions(prev => 
      prev.includes(id) 
        ? prev.filter(tid => tid !== id)
        : [...prev, id]
    );
  };

  const filteredTransactions = useMemo(() => {
    // Only filter if search has been clicked
    if (!hasSearched) {
      return mockTransactions;
    }

    return mockTransactions.filter(transaction => {
      // Partial match for transaction number
      if (filters.transNo && !transaction.txnNo.toLowerCase().includes(filters.transNo.toLowerCase())) return false;
      
      // Partial match for receipt number
      if (filters.receiptNo && !transaction.receiptNo.toLowerCase().includes(filters.receiptNo.toLowerCase())) return false;
      
      // Partial match for currency in payee field
      if (filters.currency && !transaction.payee.toLowerCase().includes(filters.currency.toLowerCase())) return false;
      
      // Partial match for originator
      if (filters.originator && !transaction.originator.toLowerCase().includes(filters.originator.toLowerCase())) return false;
      
      // Amount filter - only show transactions >= minimum amount
      if (filters.amount && filters.amount.trim() !== '') {
        const minAmount = parseFloat(filters.amount);
        if (!isNaN(minAmount) && transaction.caAccountAmount.sgdAmountNumeric < minAmount) {
          return false;
        }
      }

      // Partial match for from account
      if (filters.cardCode && !transaction.fromAccount.toLowerCase().includes(filters.cardCode.toLowerCase())) return false;

      // Payment status filter
      if (filters.paymentStatus && !transaction.transStatus.toLowerCase().includes(filters.paymentStatus.toLowerCase())) return false;
      
      return true;
    });
  }, [filters, hasSearched]);

  const selectedBSITransactions = useMemo(() => {
    return filteredTransactions.filter(t => 
      selectedTransactions.includes(t.id) && (t.agentDetails.isBSI === true) && !t.txnPost.paid
    );
  }, [selectedTransactions, filteredTransactions]);

  const handleSearch = () => {
    // Validate that at least one filter is filled
    const hasAnyFilter = 
      filters.transNo || 
      filters.receiptNo || 
      filters.cardCode || 
      filters.currency || 
      filters.originator || 
      filters.amount || 
      filters.paymentStatus ||
      filters.user ||
      filters.paymentDetails;

    if (!hasAnyFilter) {
      // Show error toast
      alert('Please enter at least one filter criteria before searching');
      return;
    }

    setHasSearched(true);
  };

  const handleReset = () => {
    setFilters({
      transNo: '',
      receiptNo: '',
      cardCode: '',
      crossNric: '',
      docName: '',
      fromDate: '',
      toDate: '',
      date: '',
      currency: '',
      status: '',
      bulkUpds: '',
      user: '',
      paymentDetails: '',
      amount: '',
      noteBankAcc: '',
      originator: '',
      remittanceUntagged: false,
      isSuspicious: false,
      paymentStatus: '',
      indicateData: false
    });
    setHasSearched(false);
    setSelectedTransactions([]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  };

  const handleSelectAll = () => {
    if (selectedTransactions.length === filteredTransactions.length && filteredTransactions.length > 0) {
      setSelectedTransactions([]);
    } else {
      setSelectedTransactions(filteredTransactions.map(t => t.id));
    }
  };

  const handleExportCSV = () => {
    const selectedData = filteredTransactions.filter(t => selectedTransactions.includes(t.id));
    
    const csvContent = [
      ['Txn No', 'Txn Date', 'Receipt No', 'From Account', 'Payee', 'Originator', 'CA Account', 'SGD Amount', 'Status'],
      ...selectedData.map(t => [
        t.txnNo,
        `${t.txnDate} ${t.txnTime}`,
        t.receiptNo,
        t.fromAccount,
        t.payee,
        t.originator,
        t.caAccountAmount.caiNumber,
        t.caAccountAmount.sgdAmount,
        t.transStatus
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${new Date().toISOString()}.csv`;
    a.click();
  };

  const calculateSelectedTotal = () => {
    const selectedData = filteredTransactions.filter(t => selectedTransactions.includes(t.id));
    return selectedData.reduce((sum, t) => sum + t.caAccountAmount.sgdAmountNumeric, 0);
  };

  const handlePaymentClick = () => {
    if (selectedTransactions.length > 0) {
      setConfirmPost(false);
      setShowPaymentDialog(true);
    }
  };

  const handleConfirmPayment = () => {
    // Process payment logic here
    console.log('Processing payment for transactions:', selectedBSITransactions);
    setShowPaymentDialog(false);
    setSelectedTransactions([]);
    setConfirmPost(false);
  };

  return (
    <div className="overflow-auto bg-gray-50">
      <div className="pt-2">
        {/* Filters Section */}
        <Card className="p-6 mb-4 bg-white">
          <div className="grid grid-cols-4 gap-x-6 gap-y-3">
            {/* Row 1 */}
            <div>
              <Label className="text-sm text-gray-600">Trans No</Label>
              <Input 
                className="h-9 mt-1" 
                value={filters.transNo}
                onChange={(e) => handleFilterChange('transNo', e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm text-gray-600">Receipt No</Label>
              <Input 
                className="h-9 mt-1"
                value={filters.receiptNo}
                onChange={(e) => handleFilterChange('receiptNo', e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm text-cyan-500">Card Code</Label>
              <Input 
                className="h-9 mt-1"
                value={filters.cardCode}
                onChange={(e) => handleFilterChange('cardCode', e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm text-cyan-500">Cross NRIC No</Label>
              <Input 
                className="h-9 mt-1"
                value={filters.crossNric}
                onChange={(e) => handleFilterChange('crossNric', e.target.value)}
              />
            </div>

            {/* Row 2 */}
            <div>
              <Label className="text-sm text-gray-600">Doc Name</Label>
              <Input 
                className="h-9 mt-1"
                value={filters.docName}
                onChange={(e) => handleFilterChange('docName', e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm text-gray-600">From Date</Label>
              <div className="relative mt-1">
                <Input 
                  type="date" 
                  className="h-9"
                  placeholder="29-10-2025"
                  value={filters.fromDate}
                  onChange={(e) => handleFilterChange('fromDate', e.target.value)}
                />
              </div>
            </div>
            <div>
              <Label className="text-sm text-gray-600">To Date</Label>
              <div className="relative mt-1">
                <Input 
                  type="date" 
                  className="h-9"
                  placeholder="29-10-2025"
                  value={filters.toDate}
                  onChange={(e) => handleFilterChange('toDate', e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-end gap-2">
              <Button 
                variant="outline" 
                size="icon" 
                className="h-9 w-9 bg-green-500 hover:bg-green-600 border-green-500"
              >
                <Check className="w-4 h-4 text-white" />
              </Button>
              <div className="flex items-center gap-1">
                <Checkbox 
                  id="indicateData"
                  checked={filters.indicateData}
                  onCheckedChange={(checked) => handleFilterChange('indicateData', !!checked)}
                  className="data-[state=checked]:bg-purple-600"
                />
                <Label htmlFor="indicateData" className="text-sm">Indicate Data</Label>
              </div>
            </div>

            {/* Row 3 */}
            <div>
              <Label className="text-sm text-gray-600">Date</Label>
              <Input 
                type="date" 
                className="h-9 mt-1"
                value={filters.date}
                onChange={(e) => handleFilterChange('date', e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm text-cyan-500">Currency</Label>
              <Input 
                className="h-9 mt-1"
                value={filters.currency}
                onChange={(e) => handleFilterChange('currency', e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm text-gray-600">Status</Label>
              <Input 
                className="h-9 mt-1"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm text-gray-600">Bulk Upds</Label>
              <Input 
                className="h-9 mt-1"
                value={filters.bulkUpds}
                onChange={(e) => handleFilterChange('bulkUpds', e.target.value)}
              />
            </div>

            {/* Row 4 */}
            <div>
              <Label className="text-sm text-gray-600">User</Label>
              <Input 
                className="h-9 mt-1"
                value={filters.user}
                onChange={(e) => handleFilterChange('user', e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm text-gray-600">Payment Details</Label>
              <Input 
                className="h-9 mt-1"
                value={filters.paymentDetails}
                onChange={(e) => handleFilterChange('paymentDetails', e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm text-gray-600">Amount</Label>
              <Input 
                type="number" 
                className="h-9 mt-1"
                placeholder="Min amount"
                value={filters.amount}
                onChange={(e) => handleFilterChange('amount', e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm text-gray-600">Note Bank Acc</Label>
              <Input 
                className="h-9 mt-1"
                value={filters.noteBankAcc}
                onChange={(e) => handleFilterChange('noteBankAcc', e.target.value)}
              />
            </div>

            {/* Row 5 */}
            <div>
              <Label className="text-sm text-gray-600">Originator</Label>
              <Input 
                className="h-9 mt-1"
                value={filters.originator}
                onChange={(e) => handleFilterChange('originator', e.target.value)}
              />
            </div>
            <div className="flex items-end">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="remittanceUntagged"
                  checked={filters.remittanceUntagged}
                  onCheckedChange={(checked) => 
                    handleFilterChange('remittanceUntagged', !!checked)
                  }
                />
                <Label htmlFor="remittanceUntagged" className="text-sm">
                  Remittance Untagged
                </Label>
              </div>
            </div>
            <div className="flex items-end">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="isSuspicious"
                  checked={filters.isSuspicious}
                  onCheckedChange={(checked) => 
                    handleFilterChange('isSuspicious', !!checked)
                  }
                />
                <Label htmlFor="isSuspicious" className="text-sm">
                  Is Suspicious
                </Label>
              </div>
            </div>
            <div className="flex items-end justify-end gap-2">
              <div className="flex flex-col gap-2">
                <Button 
                  className="bg-cyan-500 hover:bg-cyan-600 h-9 px-4"
                  onClick={handleExportCSV}
                  disabled={selectedTransactions.length === 0}
                >
                  Export Index CSV
                </Button>
                {selectedBSITransactions.length > 0 && (
                  <Button 
                    onClick={handlePaymentClick}
                    className="bg-green-600 hover:bg-green-700 h-9 px-4"
                  >
                    Post to Bank
                  </Button>
                )}
              </div>
              <Button className="bg-blue-500 hover:bg-blue-600 h-9 px-4" onClick={handleSearch}>
                Search
              </Button>
              <Button className="bg-red-500 hover:bg-red-600 h-9 px-4" onClick={handleReset}>
                Reset
              </Button>
            </div>

            {/* Row 6 */}
            <div>
              <Label className="text-sm text-gray-600">Payment Status</Label>
              <Input 
                className="h-9 mt-1"
                placeholder="Select status"
                value={filters.paymentStatus}
                onChange={(e) => handleFilterChange('paymentStatus', e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Transaction Count and Summary */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <p className="text-sm">
              Total No Of Transaction : <span className="font-medium">{filteredTransactions.length}</span>
            </p>
          </div>
          <div className="flex gap-6 text-sm">
            <span>WYR : 145,120,200</span>
            <span>QPE : 180,871,428.00</span>
          </div>
        </div>

        {/* Transaction Table */}
        <Card className="bg-white">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-white border-b">
                  <TableHead className="w-10 text-center">
                    <Checkbox 
                      checked={selectedTransactions.length === filteredTransactions.length && filteredTransactions.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  <TableHead className="text-xs">Txn Post</TableHead>
                  <TableHead className="text-xs">Txn Date</TableHead>
                  <TableHead className="text-xs">Txn No</TableHead>
                  <TableHead className="text-xs">Receipt No</TableHead>
                  <TableHead className="text-xs">From Account</TableHead>
                  <TableHead className="text-xs">Payee</TableHead>
                  <TableHead className="text-xs">Originator</TableHead>
                  <TableHead className="text-xs">CA/Account Amount</TableHead>
                  <TableHead className="text-xs">Agent Details</TableHead>
                  <TableHead className="text-xs">Receipt</TableHead>
                  <TableHead className="text-xs">Trans Status</TableHead>
                  <TableHead className="text-xs">History</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={13} className="h-32 text-center text-muted-foreground">
                      No transactions found matching the criteria
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id} className="hover:bg-gray-50 border-b">
                      <TableCell className="text-center">
                        <Checkbox 
                          checked={selectedTransactions.includes(transaction.id)}
                          onCheckedChange={() => handleSelectTransaction(transaction.id)}
                        />
                      </TableCell>
                      <TableCell className="py-3">
                        <div className="flex flex-col gap-1 text-xs">
                          {transaction.agentDetails.isBSI === true ? (
                            <>
                              {transaction.txnPost.paid ? (
                                <div className="flex items-center gap-1 text-green-600">
                                  <CheckCircle className="w-3 h-3 fill-green-600" />
                                  <span>Paid</span>
                                </div>
                              ) : (
                                <div 
                                  className="text-orange-600 cursor-pointer hover:underline"
                                  onClick={() => {
                                    setSelectedTransactions([transaction.id]);
                                    handlePaymentClick();
                                  }}
                                >
                                  Payment
                                </div>
                              )}
                              <div className="text-cyan-600 cursor-pointer underline">
                                {transaction.txnPost.paymentHistory}
                              </div>
                            </>
                          ) : (
                            <div className="text-gray-400 text-xs">-</div>
                          )}
                          <div className="text-gray-600">{transaction.txnPost.fileNo}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs whitespace-nowrap">
                        <div>{transaction.txnDate}</div>
                        <div className="text-gray-500">{transaction.txnTime}</div>
                      </TableCell>
                      <TableCell className="text-xs">{transaction.txnNo}</TableCell>
                      <TableCell className="text-xs">
                        <div className="text-cyan-600 cursor-pointer">{transaction.receiptNo}</div>
                      </TableCell>
                      <TableCell className="text-xs max-w-xs">
                        <div className="whitespace-pre-line">{transaction.fromAccount}</div>
                      </TableCell>
                      <TableCell className="text-xs max-w-xs">
                        <div className="whitespace-pre-line">{transaction.payee}</div>
                      </TableCell>
                      <TableCell className="text-xs">
                        <div>{transaction.originator}</div>
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="text-cyan-600 cursor-pointer">{transaction.caAccountAmount.caiNumber}</div>
                        <div className="font-medium">{transaction.caAccountAmount.sgdAmount}</div>
                        <div className="text-gray-500">{transaction.caAccountAmount.location}</div>
                        {transaction.caAccountAmount.account && (
                          <div className="text-gray-500">{transaction.caAccountAmount.account}</div>
                        )}
                      </TableCell>
                      <TableCell className="text-xs">
                        <div>{transaction.agentDetails.type}</div>
                        <div className="text-gray-500">{transaction.agentDetails.agentCode}</div>
                        <div className="text-gray-500">{transaction.agentDetails.account}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1 flex-wrap">
                          <Button variant="ghost" size="icon" className="h-6 w-6 text-cyan-500 hover:text-cyan-600 hover:bg-cyan-50">
                            <FileText className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6 text-cyan-500 hover:text-cyan-600 hover:bg-cyan-50">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6 text-cyan-500 hover:text-cyan-600 hover:bg-cyan-50">
                            <FileCheck className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6 text-cyan-500 hover:text-cyan-600 hover:bg-cyan-50">
                            <Printer className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6 text-purple-500 hover:text-purple-600 hover:bg-purple-50">
                            <FileText className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6 text-purple-500 hover:text-purple-600 hover:bg-purple-50">
                            <Calendar className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Input 
                          className="h-7 text-xs w-24" 
                          value={transaction.transStatus} 
                          readOnly 
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                              <span className="text-white text-xs">i</span>
                            </div>
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6 text-red-500 hover:text-red-600 hover:bg-red-50">
                            <div className="w-4 h-4 border-2 border-red-500 rounded flex items-center justify-center">
                              <span className="text-xs">×</span>
                            </div>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Payment Dialog */}
        <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl">Post To Bank</DialogTitle>
              <DialogDescription className="text-gray-500">
                Submit transaction to bank for processing
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6 py-4">
              {/* Warning Message */}
              <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                <p className="text-red-600">
                  * Transaction amount must be between 10,000 to 50,000,000
                </p>
              </div>

              {/* Transaction Summary */}
              <div className="space-y-0">
                <p className="text-gray-800">
                  {selectedBSITransactions.length} Transaction selected
                </p>
                <p className="text-gray-800">
                  Total Amount : ${selectedBSITransactions.reduce((sum, t) => sum + t.caAccountAmount.sgdAmountNumeric, 0).toFixed(2)}
                </p>
              </div>
            </div>

            <DialogFooter className="gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setShowPaymentDialog(false);
                  setConfirmPost(false);
                }}
                className="px-8"
              >
                Cancel
              </Button>
              <Button
                onClick={handleConfirmPayment}
                className="bg-blue-400 hover:bg-blue-500 px-8"
              >
                Confirm
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}