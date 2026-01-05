import React from 'react';
import { 
  Globe, 
  Users, 
  CreditCard, 
  Briefcase, 
  Building2, 
  FileText, 
  UserCheck, 
  AlertCircle, 
  Link2, 
  Target, 
  DollarSign,
  Shield,
  Search,
  ChevronRight
} from 'lucide-react';
import { Card } from './ui/card';

interface MasterDataCard {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  route: string;
}

interface SystemMasterDataProps {
  onNavigate?: (section: string) => void;
}

const masterDataCards: MasterDataCard[] = [
  {
    id: 'country',
    title: 'Country Master',
    description: 'Manage countries list for remittance destinations',
    icon: Globe,
    route: 'countrymaster'
  },
  {
    id: 'nationality',
    title: 'Nationality Master',
    description: 'Manage nationality list used for customer registration',
    icon: Users,
    route: 'nationalitymaster'
  },
  {
    id: 'settlement',
    title: 'Settlement Mode Master',
    description: 'Configure settlement modes and payment methods',
    icon: CreditCard,
    route: 'settlementmodemaster'
  },
  {
    id: 'sourceofincome',
    title: 'Source of Income',
    description: 'Define source of income categories for compliance',
    icon: DollarSign,
    route: 'sourceofincomemaster'
  },
  {
    id: 'employment',
    title: 'Employment Type',
    description: 'Manage employment type categories for customers',
    icon: Briefcase,
    route: 'employmenttypemaster'
  },
  {
    id: 'bank',
    title: 'Bank Master',
    description: 'Maintain list of banks for remittance transactions',
    icon: Building2,
    route: 'bankmaster'
  },
  {
    id: 'swift',
    title: 'Swift Master',
    description: 'Manage SWIFT codes for international bank transfers',
    icon: Link2,
    route: 'swiftmaster'
  },
  {
    id: 'purpose',
    title: 'Purpose Master',
    description: 'Define transaction purpose codes for remittances',
    icon: Target,
    route: 'purposemaster'
  },
  {
    id: 'commission',
    title: 'Commission Master',
    description: 'Configure commission rates and fee structures',
    icon: DollarSign,
    route: 'commissionmaster'
  },
  {
    id: 'screening',
    title: 'Screening Master',
    description: 'Configure screening databases and sanctions lists',
    icon: Search,
    route: 'screeningmaster'
  },
  {
    id: 'masalert',
    title: 'MAS Alert List',
    description: 'Manage Monetary Authority of Singapore alert list',
    icon: AlertCircle,
    route: 'masalertlist'
  },
  {
    id: 'haratanalert',
    title: 'Haratan Alert List',
    description: 'Manage internal company alert and watchlist',
    icon: Shield,
    route: 'haratanalertlist'
  },
  {
    id: 'relationship',
    title: 'Relationship Master',
    description: 'Define relationship types for beneficiary relationships',
    icon: UserCheck,
    route: 'relationshipmaster'
  },
  {
    id: 'natureofbusiness',
    title: 'Nature of Business Master',
    description: 'Manage business nature categories for corporate clients',
    icon: FileText,
    route: 'natureofbusinessmaster'
  }
];

export function SystemMasterData({ onNavigate }: SystemMasterDataProps) {
  const handleCardClick = (route: string) => {
    if (onNavigate) {
      onNavigate(route);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-1">System Master Data</h1>
          <p className="text-muted-foreground">
            Manage system configuration and master data settings
          </p>
        </div>

        {/* Master Data Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {masterDataCards.map((card) => {
            const Icon = card.icon;
            return (
              <Card
                key={card.id}
                className="p-5 cursor-pointer hover:shadow-md transition-all duration-200 hover:bg-muted/30 border border-border"
                onClick={() => handleCardClick(card.route)}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sidebar-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-sidebar-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm mb-1">{card.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="flex-shrink-0">
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}