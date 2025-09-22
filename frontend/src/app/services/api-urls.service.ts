import { Injectable } from '@angular/core';
import {loginBodyInterface, registerBodyInterface} from '../interfaces/authBodyInterface';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {catchError, map, Observable, of} from 'rxjs';
import {BasicResponse} from '../interfaces/basicResponse';
import {authResponseInterface} from '../pages/login-page/login-page.component';
import {baseAuthResponseInterface} from '../interfaces/authResponseInterface';
import {ServiceCommonConstants} from './service-common.constants';
import {TokenService} from './token-service';
import {
  FundingModel,
  projectCategory,
  ProjectDetailedInfo,
} from '../interfaces/projectData/projectInfoInterface';
import {addressTypes, cityType} from '../pages/project-create/projectCreateVariables';
import {Article, blogEntity} from '../interfaces/article';
import {TableRow} from '../pages/admin/admin-panel/admin-panel.component';

export interface userProfileInterface {
  email:string,
  description:string,
  first_name:string
  id:number
  last_name:string,
  picture:null,
  phone_numbers:string[]
}

export interface checkAuthResponseInterface {
  sub: string,
  email: string,
  iat: bigint,
  exp: bigint,
  type: string,
  code?:string
}
export interface checkAuthResponseToGuard extends checkAuthResponseInterface {
  isAuthenticated:boolean;
}

export interface userProfileUpdateBody{
  first_name:string,
  last_name:string,
  description:string,
  profile_picture:File,
}

@Injectable({
  providedIn: 'root'
})
export class ApiUrlsService {

  private readonly BASE_URL = `${ServiceCommonConstants.BASE_URL}`;
  private readonly AUTH_URL = `${ServiceCommonConstants.AUTH_URL}`;
  private readonly PROJECT_URL = `${ServiceCommonConstants.PROJECT_URL}`;
  private readonly COUNTRY_INFO_URL = `${ServiceCommonConstants.COUNTRY_INFO_URL}`;
  private readonly USER_PERSONAL_INFO = `${ServiceCommonConstants.USER_PERSONAL_INFO}`;
  private readonly ADMIN_URL = `${ServiceCommonConstants.ADMIN_URL}`;


  constructor(private _httpClient: HttpClient,
              private tokenService: TokenService) { }

  getBasicHeader(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.tokenService.getToken()}`
    });
  }


  authApi = {
    login: (body:loginBodyInterface) => {
        return this._httpClient.post<authResponseInterface>(`${this.AUTH_URL}login/`,body,{withCredentials:true} )
    },
    register:(body:registerBodyInterface) => {
      return this._httpClient.post<baseAuthResponseInterface>(`${this.AUTH_URL}register/`,body)
    },
    checkAuth: (): Observable<checkAuthResponseToGuard> => {
      return this._httpClient.post<checkAuthResponseInterface>(
        `${this.AUTH_URL}verify-access/`,
        {},
        {
          headers: this.getBasicHeader()
        }
      ).pipe(
        map((res: checkAuthResponseInterface) => {
          // тут не проверяется ответ потому что с бэка положительный ответ приходит только тогда когда запрос успешен,тип данных смотреть в интерфейсе checkAuthResponseInterface
          return {...res,isAuthenticated:true};
        }),
        catchError((err) => {
          return of({...err.error,isAuthenticated:false});
        })
      );
    },
    reissueAccess: () => {
      return this._httpClient.post<authResponseInterface>(`${this.AUTH_URL}reissue-access/`,{},{withCredentials:true})
    },
    logout : () => {
      return this._httpClient.post<baseAuthResponseInterface>(`${this.AUTH_URL}logout/`,{})
    }
}

  profileApi = {
    getUserOwnProfile : () : Observable<userProfileInterface> => {
      return this._httpClient.get<userProfileInterface>(`${this.USER_PERSONAL_INFO}me/`,{headers: this.getBasicHeader()})
    },
    updateUserProfile: (body: userProfileUpdateBody): Observable<BasicResponse> => {
      return this._httpClient.patch<BasicResponse>(`${this.USER_PERSONAL_INFO}me/`, body,{headers: this.getBasicHeader()});
    },
    getUserFavouriteProjects: () : Observable<ProjectDetailedInfo[]> => {
      return this._httpClient.get<ProjectDetailedInfo[]>(`${this.USER_PERSONAL_INFO}me/favorites/`,{headers: this.getBasicHeader()})
    },
    getUserProjects:(params:HttpParams) => {
      return this._httpClient.get<ProjectDetailedInfo[]>(`${this.PROJECT_URL}me`,{headers: this.getBasicHeader(),params})
    },
    getUserProfileById:(userId:number) => {
      return this._httpClient.get<userProfileInterface>(`${this.USER_PERSONAL_INFO}${userId}`,{headers: this.getBasicHeader()})
    }
  }

  project = {
    getProjects: (params : HttpParams) : Observable<ProjectDetailedInfo[]> =>  {
      return this._httpClient.get<ProjectDetailedInfo[]>(this.PROJECT_URL,{headers:this.getBasicHeader(),params})
    },
    getProjectById: (id:number) => {
      return this._httpClient.get<ProjectDetailedInfo>(`${this.PROJECT_URL}/${id}`,{headers:this.getBasicHeader()})
    },

    createProject : (body:any) => {
      return this._httpClient.post<BasicResponse>(this.PROJECT_URL,body,{headers:this.getBasicHeader()})
    },
    deleteProject:(projectId:number) => {
      return this._httpClient.delete<BasicResponse>(`${this.PROJECT_URL}${projectId}`,{headers: this.getBasicHeader()})
    },

    addToFavourites : (projectId:number) => {
      return this._httpClient.post(`${this.USER_PERSONAL_INFO}me/favorites/${projectId}/`,{},{headers: this.getBasicHeader()})
    },
    removeFromFavourites: (projectId:number) => {
      return this._httpClient.delete(`${this.USER_PERSONAL_INFO}me/favorites/${projectId}/`,{headers: this.getBasicHeader()})
    },

    getProjectCategories:() => {
      return this._httpClient.get<projectCategory[]>(`${this.PROJECT_URL}/categories/`,{headers:this.getBasicHeader()})
    },

    getFundingModel:() => {
      return this._httpClient.get<FundingModel[]>(`${this.BASE_URL}funding-models/`,{headers:this.getBasicHeader()})
    },

  }

  addresses = {
    getCitiesInAllLanguages :(params:HttpParams) => {
      return this._httpClient.get<cityType[]>(`${this.BASE_URL}cities/?lang=kk,ru,en`, {params})
    },
    getRegions : () => {
      return this._httpClient.get<addressTypes[]>(`${this.BASE_URL}regions/?lang=ru,en,kk`)
    },
  }

  blog = {
    createNewBlogPost:(body:any) => {
      return this._httpClient.post<baseAuthResponseInterface>(`${this.BASE_URL}news/`, body,{headers:this.getBasicHeader()})
    },
    getNews:(params:HttpParams) => {
      return this._httpClient.get<Article[]>(`${this.BASE_URL}news/`, {headers:this.getBasicHeader(),params})
    },
    getBlogById:(blogId:number) => {
      return this._httpClient.get<blogEntity>(`${this.BASE_URL}news/${blogId}`, {headers:this.getBasicHeader()})
    },
    deleteNews:(blogId:number) => {
      return this._httpClient.delete<baseAuthResponseInterface>(`${this.BASE_URL}news/${blogId}`, {headers:this.getBasicHeader()})
    }
  }

  admin = {
    getAllUsers : (params:HttpParams) => {
      return this._httpClient.get<TableRow[]>(`${this.ADMIN_URL}users/`, {headers:this.getBasicHeader(),params})
    },
    updateUserRole:(userId:number,roleData:{add_role?:string,remove_role?:string}) => {
      return this._httpClient.patch<baseAuthResponseInterface>(`${this.ADMIN_URL}users/${userId}`, roleData,{headers:this.getBasicHeader()})
    },
    getPermissions:() => {
      return this._httpClient.get(`${this.BASE_URL}permissions/`,{headers:this.getBasicHeader()})
    },
    rejectProject:(projectId:number,report:{report:string}) => {
      return this._httpClient.patch<baseAuthResponseInterface>(`${this.ADMIN_URL}projects/submissions/${projectId}/reject/`,report,{headers:this.getBasicHeader()})
    },
    deactivateProject:(projectId:number) => {
      return this._httpClient.patch<baseAuthResponseInterface>(`${this.ADMIN_URL}projects/${projectId}/deactivate/`,{},{headers:this.getBasicHeader()})
    },
    activateProject:(projectId:number) => {
      return this._httpClient.patch<baseAuthResponseInterface>(`${this.ADMIN_URL}projects/submissions/${projectId}/approve/`,{},{headers:this.getBasicHeader()})
    }
  }
}
