import { Injectable } from '@angular/core';
import {loginBodyInterface, registerBodyInterface} from '../interfaces/authBodyInterface';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ProfileInfoResponse} from '../interfaces/profileInfoResponse';
import {SettedUserInfoResponse} from '../interfaces/settedUserInfoResponse';
import {UserProjectsResponse} from '../interfaces/userProjectsResponse';
import {BasicResponse} from '../interfaces/basicResponse';
import {authResponseInterface} from '../pages/login-page/login-page.component';
import {baseAuthResponseInterface} from '../interfaces/authResponseInterface';

export interface userProfileInterface {
  email:string,
  first_name:string
  id:number
  last_name:string,
  picture:null
}

@Injectable({
  providedIn: 'root'
})
export class ApiUrlsService {

  BASE_URL = 'http://starthub-api:8000/api/v2/'
  basicHeader = {
    headers:{
      'Content-Type': 'application/json'
    }
  }

  tokenInHeader = {
    headers:{
      'Authorization': 'Bearer '+ localStorage.getItem('accessToken')
    }
  }



  constructor(private _httpClient: HttpClient) { }

  authApi = {
    login: (body:loginBodyInterface) => {
        return this._httpClient.post<authResponseInterface>(`${this.BASE_URL}auth/login/`,body)
    },
    register:(body:registerBodyInterface) => {
      return this._httpClient.post<baseAuthResponseInterface>(`${this.BASE_URL}auth/register/`,body)
    }
  }

  profileApi = {
    getUserProfileInformation : () :Observable<userProfileInterface> => {
      return this._httpClient.get<userProfileInterface>(`${this.BASE_URL}users/me/`)
    },
    setUserData: (body: string): Observable<SettedUserInfoResponse> => {
      return this._httpClient.put<SettedUserInfoResponse>(`${this.BASE_URL}user-info/set-data`, body);
    },
    getUserProjects:() => {
    // ,this.tokenInHeader
      return this._httpClient.get<UserProjectsResponse>(`${this.BASE_URL}user-info/get-user-projects`);
    }
  }

  catalogApi = {
    getCatalogData : (params:any) => {
      return this._httpClient.get(`${this.BASE_URL}api/catalog`,{params})
    },
    deleteProjectById : (id:number) => {
      return this._httpClient.delete<BasicResponse>(`${this.BASE_URL}api/projects/${id}`)
    }
  }

  createProject(projectData: any): Observable<any> {
    return this._httpClient.post(`${this.BASE_URL}api/projects`, projectData);
  }

  getProjects(): Observable<any> {
    return this._httpClient.get<any>(`${this.BASE_URL}api/projects`);
  }

  getProjectDetail(projectId: string): Observable<any> {
    return this._httpClient.get<any>(`${this.BASE_URL}api/projects/${projectId}`);
  }

  getNews(): Observable<any> {
    return this._httpClient.get<any>(`${this.BASE_URL}blog/get_news`);
  }
}
