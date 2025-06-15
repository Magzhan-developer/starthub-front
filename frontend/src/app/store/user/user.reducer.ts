import {createReducer, on} from '@ngrx/store';
import * as UserActions from './user.actions';

export interface UserInfo{
  email:string,
  first_name:string
  id:number
  last_name:string,
  picture:null
}
export interface UserState {
  user: UserInfo | null;
  loading: boolean;
  error: string | null;
}

export const initialState: UserState = {
  user: null,
  loading: false,
  error: ''
};


export const userReducer = createReducer(
  initialState,
  on(UserActions.loadUser, state => ({ ...state, loading: true })),
  on(UserActions.loadUserSuccess, (state, { user }) => ({ user, loading: false, error: null })),
  on(UserActions.loadUserFailure, (state, { error }) => ({ ...state, loading: false, error })),
  on(UserActions.clearUser, state => ({ ...state, user: null }))
);
