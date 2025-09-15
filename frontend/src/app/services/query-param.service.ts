import { Injectable } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {HttpParams} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class QueryParamService {

  constructor(
    private _activatedRoute:ActivatedRoute,
    private router:Router
  ) { }

  hasQueryParams(): boolean {
    return Object.keys(this._activatedRoute.snapshot.queryParams).length > 0;
  }

  updateQueryParams(filterObject:Record<string,any>) {
    this.router.navigate([], {
      queryParams: filterObject,
      queryParamsHandling: 'merge'
    });
  }

  get queryParams(): HttpParams {
    let params = new HttpParams();
    const query: Record<string, any> = {
      ...this._activatedRoute.snapshot.queryParams
    };

    Object.keys(query).forEach(key => {
      const value = query[key];
      if (value !== null && value !== undefined && value !== '') {
        params = params.set(key, value);
      }
    });

    return params;
  }
}
