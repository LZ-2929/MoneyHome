import React, { useState } from 'react';
import { 
  Shield, 
  Search, 
  XCircle,
  Settings,
  ChevronRight,
  X,
  AlertTriangle
} from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ScreeningMaster } from "../master/ScreeningMaster";
import TTScreeningRejectedReport from "../reports/TTScreeningRejectedReport";
import TransactionScreeningReport from '../compliance/TransactionScreeningReport';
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
  }
];

export default function ScreeningPage({ onNavigate }: ScreeningPageProps) {
  const [showRejectReport, setShowRejectReport] = useState(false);
  const [showScreeningMaster, setShowScreeningMaster] = useState(false);

  const handleCardClick = (route: string) => {
    if (route === "ttscreeningrejectedreport") {
      setShowRejectReport(true);
    } else if (route === "screeningmaster") {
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

  // If showing reject report popup
  if (showRejectReport) {
    return (
      <div className="p-8">
        <div className="max-w-[1800px] mx-auto">
          {/* Header with Close Button */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="mb-1">TT Screening Rejected Report</h1>
                <p className="text-muted-foreground">
                  View and track all TT screening transactions that were rejected, with reasons and timestamps
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowRejectReport(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <TTScreeningRejectedReport />
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div>
                  <h1 className="text-foreground mb-1 text-2xl font-semibold">Transaction Screening</h1>
                  <p className="text-muted-foreground">
                    Real-time screening of transactions against sanctions lists and watchlists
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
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

          <Card className="p-5 border-red-200 bg-red-50/30 cursor-pointer hover:shadow-md transition-all duration-200 hover:bg-red-50/50" 
          onClick={() => setShowRejectReport(true)}>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-600 flex items-center justify-center">
                <XCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Flagged/Rejected</p>
                <p className="text-2xl text-foreground">47</p>
                <p className="text-xs text-red-600 mt-1">Click to review</p>
              </div>
            </div>
          </Card>
        </div>
          {/* Transaction Screening Report Component */}
          <TransactionScreeningReport />
      </div>
    </div>
  );
}
