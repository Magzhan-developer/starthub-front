export interface projectInfo{
  "id": number,
  "name": string,
  "slug": string,
  "description": string,
  "category": {
    "id": number,
    "name": string,
    "slug": string
  },
  "company": {
    "name": string,
    "slug": string,
    "founder": {
      "name": string,
      "surname": string,
      "description": string
    },
    "country_code": string,
    "business_id": string,
    "established_date": string
  },
  "creator_id": number,
  "funding_model": {
    "id": number,
    "name": string,
    "slug": string
  },
  "goal_sum": number,
  "current_sum": number,
  "deadline": string,
  "stage": string,
  "projectImg":string,
  "isFavourite":boolean
}
