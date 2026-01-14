// Shared detail view  for all System Master Data types

import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { Card } from '../ui/card';
import type { MasterDataCard } from './masterDataConfig';

type Props = {
  master: MasterDataCard;
  onBack: () => void;
};

export function MasterDataDetail({ master, onBack }: Props) {
  const Icon = master.icon;

  return (


    <div className="space-y-4">
      {/* Top Bar */}
          <button
            type="button"
            className="h-9 px-3 rounded-md border border-border hover:bg-muted flex items-center gap-2"
            onClick={onBack}
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>


      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sidebar-primary/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-sidebar-primary" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">{master.title}</h2>
            <p className="text-sm text-muted-foreground">
              {master.description}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            className="h-9 px-3 rounded-md bg-[#1E88E5] text-white hover:bg-[#1976D2]"
            onClick={() => {
              // Later: open Add dialog
              console.log('ADD clicked for:', master.id);
            }}
          >
            + Add
          </button>
        </div>
      </div>

      {/* Shared UI Area (Form + Table) */}
      <Card className="p-5">
        <div className="text-sm text-muted-foreground">
          Shared detail UI (Div A). Current master key:{' '}
          <span className="font-medium text-foreground">{master.id}</span>
        </div>

        {/* 
          This is where you will put:
          - Add/Edit form
          - Table listing
          - API calls
          Switch logic based on master.id
        */}
      </Card>
    </div>
  );
}
