  import React, { useState } from 'react';
import { 
  Shield, 
  FileText, 
  Calendar, 
  CalendarRange, 
  CalendarClock,
  ChevronRight,
  X
} from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import {MonthlySubmissionReports} from '../reports/MonthlySubmissionReports';
import {HalfYearlySubmissionReports} from '../reports/HalfYearlySubmissionReports';
import {AnnualSubmissionReports} from '../reports/AnnualSubmissionReports';
import TTMASReport from '../reports/TTMASReport';

interface MASCard {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  route: string;
  badge?: string;
}

interface MASPageProps {
  onNavigate?: (section: string) => void;
}

const complianceCards: MASCard[] = [
  {
    id: 'ttmasreport',
    title: 'TT MAS Report',
    description: 'Transaction reports for MAS regulatory compliance monitoring',
    icon: FileText,
    route: 'ttmasreport',
    badge: 'Compliance'
  }
];

const reportingCards: MASCard[] = [
  {
    id: 'monthlysubmission',
    title: 'Monthly Submission',
    description: 'PSN-04 monthly payment services reporting and submission',
    icon: Calendar,
    route: 'monthlysubmissionreports',
    badge: 'PSN-04'
  },
  {
    id: 'halfyearlysubmission',
    title: 'Half-Yearly Submission',
    description: 'PSN-04 half-yearly payment services reporting and submission',
    icon: CalendarRange,
    route: 'halfyearlysubmissionreports',
    badge: 'PSN-04'
  },
  {
    id: 'annualsubmission',
    title: 'Annual Submission',
    description: 'PSN-04 annual payment services reporting and submission',
    icon: CalendarClock,
    route: 'annualsubmissionreports',
    badge: 'PSN-04'
  }
];

export default function MASPage({ onNavigate }: MASPageProps) {
  const [activeCard, setActiveCard] = useState<MASCard | null>(null);


  const handleCardClick = (card: MASCard) => {
  setActiveCard(card);
  };


  if (activeCard) {
  return (
    <div className="p-8">
      <div className="max-w-[1800px] mx-auto">
        {/* Header with Close Button */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="mb-1">{activeCard.title} Report</h1>
            <p className="text-muted-foreground">{activeCard.description}</p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setActiveCard(null)}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Show the right report component */}
        {activeCard.route === "ttmasreport" && <TTMASReport />}
        {activeCard.route === "monthlysubmissionreports" && <MonthlySubmissionReports />}
        {activeCard.route === "halfyearlysubmissionreports" && <HalfYearlySubmissionReports />}
        {activeCard.route === "annualsubmissionreports" && <AnnualSubmissionReports />}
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
                  <h1>MAS Compliance & Reports</h1>
                  <p className="text-sm text-muted-foreground">
                    Monetary Authority of Singapore regulatory compliance and PSN-04 reporting
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 1: MAS Compliance */}
        <div className="mb-10">
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-5 h-5 text-blue-600" />
              <h2 className="text-foreground">MAS Compliance</h2>
            </div>
            <p className="text-sm text-muted-foreground ml-7">
              Regulatory compliance monitoring and alert management
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {complianceCards.map((card) => {
              const Icon = card.icon;
              return (
                <Card
                  key={card.id}
                  className="p-5 cursor-pointer hover:shadow-md transition-all duration-200 hover:bg-muted/30 border border-border"
                  onClick={() => handleCardClick(card)}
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
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 shrink-0">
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

        {/* Section 2: MAS PSN-04 Reporting */}
        <div className="mb-10">
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-1">
              <FileText className="w-5 h-5 text-blue-600" />
              <h2 className="text-foreground">MAS PSN-04 Reporting</h2>
            </div>
            <p className="text-sm text-muted-foreground ml-7">
              Payment services notice reporting and regulatory submissions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reportingCards.map((card) => {
              const Icon = card.icon;
              return (
                <Card
                  key={card.id}
                  className="p-5 cursor-pointer hover:shadow-md transition-all duration-200 hover:bg-muted/30 border border-border"

                  onClick={() => handleCardClick(card)}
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
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 shrink-0">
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
      </div>
    </div>
  );
}
