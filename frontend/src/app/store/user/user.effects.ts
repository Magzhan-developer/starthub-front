import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {ApiUrlsService} from '../../services/api-urls.service';
import * as UserActions from './user.actions';
import {catchError, exhaustMap, map, of, switchMap, tap} from 'rxjs';
import {UserInfo} from './user.reducer';
@Injectable()
export class UserEffects {
  loadUser$ = createEffect(() => {
      console.log('actions$:', this.actions$);


   return this.actions$.pipe(
      ofType(UserActions.loadUser),
      tap(() => console.log('🔥 loadUser action received')),
      switchMap(() =>
        this.api.profileApi.getUserProfileInformation().pipe(
          map((user: UserInfo) => {
            console.log('✅ user from API:', user);
            return UserActions.loadUserSuccess({ user });
          }),
          catchError(error => {
            console.error('❌ error loading user', error);
            return of(UserActions.loadUserFailure({ error }));
          })
        )
      )
    )
  }
  );

  constructor(private actions$: Actions, private api: ApiUrlsService) {
    console.log('actions$:', actions$);
  }
}
