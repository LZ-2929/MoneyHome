// Configuration for System Master Data cards

import React from 'react';
import {
  Globe,
  Users,
  CreditCard,
  Briefcase,
  Building2,
  FileText,
  UserCheck,
  Link2,
  Target,
  DollarSign,
  Search,
} from 'lucide-react';

export interface MasterDataCard {
  id: string; // used as the main key (COUNTRIES, CURRENCIES, etc.)
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export const masterDataCards: MasterDataCard[] = [
  {
    id: 'BANK',
    title: 'Bank List',
    description: 'Maintain list of banks for remittance transactions',
    icon: Building2,
  },
  {
    id: 'COUNTRY',
    title: 'Countries List',
    description: 'Manage countries list for remittance destinations',
    icon: Globe,
  },
  {
    id: 'CURRENCY',
    title: 'Currencies List',
    description: 'Manage currencies list',
    icon: DollarSign,
  },
  {
    id: 'EMPLOYMENT',
    title: 'Employment List',
    description: 'Manage employment type categories for customers',
    icon: Briefcase,
  },
  {
    id: 'IDENTIFIER',
    title: 'Identifier List',
    description: 'Manage customer identifier type',
    icon: Briefcase,
  },
  {
    id: 'NATIONALITY',
    title: 'Nationality List',
    description: 'Manage nationality list used for customer registration',
    icon: Users,
  },
  {
    id: 'NATURE OF BUSINESS',
    title: 'Nature of Business List',
    description: 'Manage business nature categories for corporate clients',
    icon: FileText,
  },
  {
    id: 'PURPOSE',
    title: 'Purpose List',
    description: 'Define transaction purpose codes for remittances',
    icon: Target,
  },
  {
    id: 'RELATIONSHIP',
    title: 'Relationship List',
    description: 'Define relationship types for beneficiary relationships',
    icon: UserCheck,
  },
  {
    id: 'SETTLEMENT',
    title: 'Settlement Mode List',
    description: 'Configure settlement modes and payment methods',
    icon: CreditCard,
  },
  {
    id: 'SOURCE OF INCOME',
    title: 'Source of Income',
    description: 'Manage source of income categories for customers',
    icon: DollarSign,
  },
  {
    id: 'SWIFT',
    title: 'Swift List',
    description: 'Manage SWIFT codes for international bank transfers',
    icon: Link2,
  },
  // {
  //   id: 'SCREENING',
  //   title: 'Screening Master',
  //   description: 'Configure screening databases and sanctions lists',
  //   icon: Search,
  // },
];
