import React, { useState } from 'react';
import { 
  Shield, 
  Search, 
  XCircle,
  Settings,
  ChevronRight,
  X
} from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ScreeningMaster } from "../master/ScreeningMaster";
import { Button } from '../ui/button';

interface ScreeningCard {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  route: string;
  badge?: string;
  badgeColor?: string;
}

interface ScreeningPageProps {
  onNavigate?: (section: string) => void;
}

const screeningCards: ScreeningCard[] = [
  {
    id: 'transactionscreening',
    title: 'Transaction Screening',
    description: 'Real-time screening of transactions against sanctions lists and watchlists',
    icon: Search,
    route: 'transactionscreeningreport',
    badge: 'Monitoring',
    badgeColor: 'bg-green-50 text-green-700 border-green-200'
  },
  {
    id: 'screeningreject',
    title: 'Screening Reject Report',
    description: 'Review and manage transactions flagged or rejected by screening',
    icon: XCircle,
    route: 'ttscreeningrejectedreport',
    badge: 'Reports',
    badgeColor: 'bg-red-50 text-red-700 border-red-200'
  }
];

export default function ScreeningPage({ onNavigate }: ScreeningPageProps) {
  const [showScreeningMaster, setShowScreeningMaster] = useState(false);

  const handleCardClick = (route: string) => {
    if (route === "screeningmaster") {
      setShowScreeningMaster(true);
    } else if (onNavigate) {
      onNavigate(route);
    }
  };

  const handleScreeningMasterClick = () => {
    setShowScreeningMaster(true);
  };

  // If showing screening master popup
  if (showScreeningMaster) {
    return (
      <div className="p-8">
        <div className="max-w-[1400px] mx-auto">
          {/* Header with Close Button */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1E88E5] to-[#1565C0] rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="mb-1">Screening Master</h1>
                <p className="text-muted-foreground">
                  Configure system screening thresholds and automation settings
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowScreeningMaster(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <ScreeningMaster />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1>Screening Management</h1>
                  <p className="text-sm text-muted-foreground">
                    Transaction screening and compliance monitoring system
                  </p>
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={handleScreeningMasterClick}
              className="gap-2 text-blue-600 border-blue-200 hover:bg-blue-50"
            >
              <Settings className="w-4 h-4" />
              Screening Master
            </Button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <Card className="p-5 border-blue-200 bg-blue-50/30">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                <Search className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Today's Screening</p>
                <p className="text-2xl text-foreground">1,245</p>
                <p className="text-xs text-green-600 mt-1">↑ 12% from yesterday</p>
              </div>
            </div>
          </Card>

          <Card className="p-5 border-green-200 bg-green-50/30">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Approved</p>
                <p className="text-2xl text-foreground">1,198</p>
                <p className="text-xs text-muted-foreground mt-1">96.2% pass rate</p>
              </div>
            </div>
          </Card>

          <Card className="p-5 border-red-200 bg-red-50/30">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-600 flex items-center justify-center">
                <XCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Flagged/Rejected</p>
                <p className="text-2xl text-foreground">47</p>
                <p className="text-xs text-red-600 mt-1">Requires review</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Screening Tools Section */}
        <div className="mb-10">
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-5 h-5 text-blue-600" />
              <h2 className="text-foreground">Screening Tools</h2>
            </div>
            <p className="text-sm text-muted-foreground ml-7">
              Access transaction screening and rejected transaction reports
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {screeningCards.map((card) => {
              const Icon = card.icon;
              return (
                <Card
                  key={card.id}
                  className="p-5 cursor-pointer hover:shadow-md transition-all duration-200 hover:bg-muted/30 border border-border"
                  onClick={() => handleCardClick(card.route)}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-600/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-600" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-foreground">{card.title}</h3>
                        {card.badge && (
                          <Badge variant="outline" className={`${card.badgeColor} shrink-0`}>
                            {card.badge}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {card.description}
                      </p>
                      <div className="flex items-center text-sm text-blue-600">
                        <span>Open</span>
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Info Section */}
        <Card className="p-6 bg-blue-50/30 border-blue-200">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="text-foreground mb-2">About Screening</h3>
              <p className="text-sm text-muted-foreground mb-3">
                The screening system automatically checks all transactions against multiple sanctions lists, 
                watchlists, and regulatory databases including MAS alerts, OFAC, UN sanctions, and internal 
                watchlists to ensure compliance with AML/CFT regulations.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-muted-foreground">Real-time screening on transaction submission</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-muted-foreground">Multi-database cross-referencing</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-muted-foreground">Automatic name matching algorithms</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-muted-foreground">Compliance officer review workflow</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
