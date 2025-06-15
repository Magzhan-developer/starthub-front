export interface AuthResponseInterface {
  AUTH_STATUS:string,
  access_token:string,
}

export interface baseAuthResponseInterface{
  detail: string,
  code: string
}
