import {environment} from '../core/environments/environment';

export class ServiceCommonConstants {
  public static readonly BASE_URL = environment.apiUrl + 'api/v2/';
  public static readonly AUTH_URL = environment.apiUrl + 'api/v2/auth/';
  public static readonly PROJECT_URL = environment.apiUrl + 'api/v2/projects/';
  public static readonly USER_PERSONAL_INFO = environment.apiUrl + 'api/v2/users/';
  public static readonly ADMIN_URL = environment.apiUrl + 'api/v2/admin/';


  public static readonly COUNTRY_INFO_URL = 'https://ipwho.is/';
}
