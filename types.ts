
export interface Apartment {
  id: number;
  unitNo: string;
  floor: string;
  facing: string;
  unitType: string;
  carParkType: string;
  uds: number;
  reraCarpetArea: number;
  salableArea: number;
}

export enum ApartmentStatus {
  Available = 'Available',
  InProcess = 'In Process',
  BlockedByCompany = 'Blocked by Company',
  Sold = 'Sold',
}

export enum SoldToType {
    DirectToCustomer = 'Direct to Customer',
    PreInvestor = 'Pre-Investor',
    AgreementInvestor = 'Agreement Investor',
}

export interface ArchivedSale {
    customerName?: string;
    customerMobile?: string;
    soldBy?: string;
    finalPrice?: number;
    soldTo?: SoldToType;
    soldDate: string; // ISO date string of when it was sold
    archivedDate: string; // ISO date string of when it was archived/made available again
}

export interface ApartmentRecord extends Apartment {
  status: ApartmentStatus;
  statusDetails: {
    customerName?: string;
    customerMobile?: string;
    quotedPrice?: number;
    soldBy?: string; // name of sales user
    finalPrice?: number;
    finalQuoteUrl?: string; 
    blockedBy?: string; // name of sales user
    soldTo?: SoldToType;
    lastUpdated?: string; // ISO date string
    incentive?: number; // Incentive for this specific sale
    uploadedQuoteFilename?: string; // To store the name of the uploaded file
  };
  archive?: ArchivedSale[];
}

export interface SalesUser {
    email: string;
    name: string;
    incentives?: number;
    password?: string;
}

export interface User {
    email: string;
    name: string;
    role: 'Admin' | 'Sales';
    incentives?: number;
    password?: string;
}


export interface QuoteRecord {
    quoteId: string;
    userEmail: string;
    unitNo: string;
    customerName: string;
    date: string;
    quoteData: any; // The full calculatedQuote object
}

export interface AppConfig {
    basicRatePerSqFt: number;
    minBasicRatePerSqFt: number;
    maxBasicRatePerSqFt: number;
    carParkingCharges: number;
    otherAmenitiesCharges: number;
}