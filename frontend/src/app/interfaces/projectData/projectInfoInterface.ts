export type ProjectStatus = "active" | "under_moderation" | "completed" | "cancelled";

// export interface projectInfo{
//   "id": number,
//   "name": string,
//   "slug": string,
//   "description": string,
//   "category": {
//     "id": number,
//     "name": string,
//     "slug": string
//   },
//   "company": {
//     "name": string,
//     "slug": string,
//     "founder": {
//       "name": string,
//       "surname": string,
//       "description": string
//     },
//     "country_code": string,
//     "business_id": string,
//     "established_date": string
//   },
//   "creator_id": number,
//   "funding_model": {
//     "id": number,
//     "name": string,
//     "slug": string
//   },
//   "goal_sum": number,
//   "current_sum": number,
//   "deadline": string,
//   "stage": string,
//   "projectImg":string,
//   "isFavourite":boolean
// }


export interface ProjectDetailedInfo {
  id: number;
  name: string;
  slug: string;
  goal_description: string | null;
  description: string;

  media: string[];

  categories: Category[];

  company: Company;

  user: User;

  funding_model: FundingModel;

  goal_sum: number;
  current_sum: number;
  deadline: string; // ISO-строка
  stage: string;
  status: ProjectStatus;
  is_favorite: boolean;

  file_urls: string[];

  steps: Step[];

  incubator: Incubator | null;
  accelerator: Accelerator | null;
  crowdfunding: Crowdfunding | null;
  investments: Investment[] | null;
  government_grants: GovernmentGrant[] | null;
  bootstraps: Bootstrap[] | null;
  bank_loans: BankLoan[] | null;

  ltv: number | null;
  arpu: number | null;
  arppu: number | null;
  cac: number | null;
  nps: number | null;
  roi: number | null;
  aov: number | null;
  churn_rate: number | null;
  retention_rate: number | null;
  conversion_rate: number | null;

  useful_links: UsefulLink[];

  total_investment_amount: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Company {
  id: number;
  name: string;
  slug: string;
  founder: Founder;
  country_code: string;
  business_id: string;
  established_date: string; // ISO-строка
}

export interface Founder {
  name: string;
  surname: string;
  description: string;
}

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
}

export interface FundingModel {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  recommended?: boolean;
}

export interface Step {
  id: number;
  name: string;
  description: string;
  date: string; // ISO
}

export interface Incubator {
  id: number;
  name: string;
  description: string;
}

export interface Accelerator {
  id: number;
  name: string;
  description: string;
}

export interface Crowdfunding {
  id: number;
  name: string;
  amount: number;
}

export interface Investment {
  id: number;
  organization_name: string;
  slug: string;
  amount: number;
  social_links: SocialLink[];
  phones: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface GovernmentGrant {
  id: number;
  grant_name: string;
  grant_name_slug: string;
  amount: number;
  organization_name: string;
  organization_name_slug: string;
}

export interface Bootstrap {
  id: number;
  description: string;
}

export interface BankLoan {
  id: number;
  organization_name: string;
  amount: number;
  terms: string;
}

export interface UsefulLink {
  id: number;
  name: string;
  url: string;
}


export interface projectCategory{
  id: number;
  name: string;
  slug: string;
}
