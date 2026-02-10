// Breadcrumb configuration for all pages
export interface BreadcrumbConfig {
  label: string;
  parent?: string;
  parentRoute?: string; // Route to navigate to when clicking parent
}

export const breadcrumbMap: Record<string, BreadcrumbConfig> = {
  // Dashboard
  dashboard: { label: 'Dashboard' },
  
  // Remittance
  remit: { label: 'Remit' },
  
  // KYC Module
  customerlist: { label: 'Customer List', parent: 'KYC' },
  setcustomertransactionlimit: { label: 'Set Customer Transaction Limit', parent: 'KYC' },
  highriskcustomer: { label: 'High Risk Customer', parent: 'KYC' },
  rebatereport: { label: 'Rebate', parent: 'KYC' },
  customerbalancereport: { label: 'Customer Balance', parent: 'KYC' },
  
  // Finance Module
  buyselltransactionreport: { label: 'Buy/Sell Transaction', parent: 'Finance' },
  dailycurrencyrate: { label: 'Daily Currency Rate', parent: 'Finance' },
  locationcurrencystock: { label: 'Location Currency Stock', parent: 'Finance' },
  currencystockupdate: { label: 'Currency Stock Update', parent: 'Finance' },
  agentdailyrates: { label: 'Agent Daily Rate', parent: 'Finance' },
  
  // Compliance Module
  suspicioustransactionreport: { label: 'Suspicious Transaction Report (STR)', parent: 'Compliance' },
  screeningpage: { label: 'Screening', parent: 'Compliance' },
  maspage: { label: 'MAS', parent: 'Compliance' },
  haratanalertlist: { label: 'Haratan Alert', parent: 'Compliance' },
  
  // Screening Sub-pages (from Screening Page) - with parentRoute for navigation back
  transactionscreeningreport: { label: 'Transaction Screening', parent: 'Screening', parentRoute: 'screeningpage' },
  ttscreeningrejectedreport: { label: 'Screening Reject Report', parent: 'Screening', parentRoute: 'screeningpage' },
  screeningmaster: { label: 'Screening Master', parent: 'Screening', parentRoute: 'screeningpage' },

  // MAS Sub-pages (from MAS Page) - with parentRoute for navigation back
  masalertlist: { label: 'MAS Alert List', parent: 'MAS', parentRoute: 'maspage' },
  ttmasreport: { label: 'TT MAS Report', parent: 'MAS', parentRoute: 'maspage' },
  monthlysubmissionreports: { label: 'Monthly Submission', parent: 'MAS', parentRoute: 'maspage' },
  halfyearlysubmissionreports: { label: 'Half-Yearly Submission', parent: 'MAS', parentRoute: 'maspage' },
  annualsubmissionreports: { label: 'Annual Submission', parent: 'MAS', parentRoute: 'maspage' },
  
  // TT Report Module
  ttauditreport: { label: 'TT Audit & History Log', parent: 'TT Report' },
  ttagentprocessing: { label: 'TT Agent Processing', parent: 'TT Report' },
  ttdailysummaryreport: { label: 'TT Daily Operation', parent: 'TT Report' },
  
  // Profit Module
  transactionprofitreport: { label: 'Transaction Profit Report', parent: 'Profit' },
  remitbireport: { label: 'Remit BI Report', parent: 'Profit' },
  gainlossprofitreport: { label: 'Gain / Loss Profit', parent: 'Profit' },
  
  // Settings Module
  companymaster: { label: 'Company Settings', parent: 'Settings' },
  commissionmaster: { label: 'Commission', parent: 'Settings' },
  userrolesmanagement: { label: 'User & Roles Management', parent: 'Settings' },
  systemmasterdata: { label: 'System Master Data', parent: 'Settings' },
  commissionmaster: { label: 'Commission Master', parent: 'Settings'},
  
  // Master Data (from System Master Data) - with parentRoute for navigation back
  /*countrymaster: { label: 'Country Master', parent: 'System Master Data', parentRoute: 'systemmasterdata' },
  nationalitymaster: { label: 'Nationality Master', parent: 'System Master Data', parentRoute: 'systemmasterdata' },
  settlementmodemaster: { label: 'Settlement Mode Master', parent: 'System Master Data', parentRoute: 'systemmasterdata' },
  sourceofincomemaster: { label: 'Source of Income', parent: 'System Master Data', parentRoute: 'systemmasterdata' },
  employmenttypemaster: { label: 'Employment Type', parent: 'System Master Data', parentRoute: 'systemmasterdata' },
  bankmaster: { label: 'Bank Master', parent: 'System Master Data', parentRoute: 'systemmasterdata' },
  swiftmaster: { label: 'Swift Master', parent: 'System Master Data', parentRoute: 'systemmasterdata' },
  purposemaster: { label: 'Purpose Master', parent: 'System Master Data', parentRoute: 'systemmasterdata' },
  screeningmaster: { label: 'Screening Master', parent: 'System Master Data', parentRoute: 'systemmasterdata' },
  relationshipmaster: { label: 'Relationship Master', parent: 'System Master Data', parentRoute: 'systemmasterdata' },
  natureofbusinessmaster: { label: 'Nature of Business Master', parent: 'System Master Data', parentRoute: 'systemmasterdata' },
  */
  // Other pages
  transactionlisting: { label: 'Transaction Listing' },
  usergroup: { label: 'User Group' },
  user: { label: 'User' },
};

export interface BreadcrumbItem {
  label: string;
  route?: string;
}

export function getBreadcrumbs(sectionId: string): BreadcrumbItem[] {
  const config = breadcrumbMap[sectionId];
  
  if (!config) {
    return [{ label: sectionId }];
  }
  
  const breadcrumbs: BreadcrumbItem[] = [];
  
  if (config.parent) {
    breadcrumbs.push({ 
      label: config.parent,
      route: config.parentRoute // This will be the route to navigate back to
    });
  }
  
  breadcrumbs.push({ label: config.label });
  
  return breadcrumbs;
}