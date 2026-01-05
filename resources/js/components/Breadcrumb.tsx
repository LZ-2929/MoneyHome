import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Link } from '@inertiajs/react';

interface BreadcrumbItem {
  label: string;
  route?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate?: (route: string) => void;
}

export function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 px-8 lg:px-8 md:px-4 sm:px-3 py-3 md:py-2 bg-muted/30 border-b text-sm overflow-x-auto">
      {/* Home icon */}
      <Link
          href={'dashboard'}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
      >
          <Home className="h-4 w-4" />
          <span className="hidden sm:inline">Home</span>
      </Link>

      {/* Breadcrumb items */}
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          {index === items.length - 1 ? (
            // Last item - not clickable
            <span className="text-foreground whitespace-nowrap">{item.label}</span>
          ) : item.route ? (
            // Item with route - clickable
             <Link
                href={item.route!}
                className="text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ) : (
            // Item without route - not clickable but styled like text
            <span className="text-muted-foreground whitespace-nowrap">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}