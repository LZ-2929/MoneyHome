// Main entry component for System Master Data menu

import React, { useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Card } from './ui/card';

import { masterDataCards } from './master/masterDataConfig';
import { MasterDataDetail } from './master/MasterDataDetail';

export function SystemMasterData() {
  const [activeMasterId, setActiveMasterId] = useState<string | null>(null);

  const activeMaster = useMemo(
    () => masterDataCards.find((x) => x.id === activeMasterId) ?? null,
    [activeMasterId]
  );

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

        {!activeMaster ? (
          /* ===== MENU VIEW ===== */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {masterDataCards.map((card) => {
              const Icon = card.icon;

              return (
                <Card
                  key={card.id}
                  className="p-5 cursor-pointer hover:shadow-md transition-all duration-200 hover:bg-muted/30 border border-border"
                  onClick={() => setActiveMasterId(card.id)}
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
        ) : (
          /* ===== DETAIL VIEW (DIV A) ===== */
          <MasterDataDetail
            master={activeMaster}
            onBack={() => setActiveMasterId(null)}
          />
        )}

      </div>
    </div>
  );
}
