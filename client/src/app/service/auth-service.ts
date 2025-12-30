import {Injectable} from '@angular/core';
import {JwksValidationHandler, OAuthService} from 'angular-oauth2-oidc';
import {Auth} from './auth';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import {NewVersionAuth} from './NewVersionAuth';

@Injectable({providedIn:'root'})
export class AuthService {
  constructor(private oauthService: NewVersionAuth,private http:HttpClient) {
    this.oauthService.configure({
      loginUrl: 'http://localhost:8081/oauth/token',
      clientId: 'frontend-client',
      dummyClientSecret: 'secret',  // required for password grant with Basic Auth
      scope: 'read write',
      tokenEndpoint: 'http://localhost:8081/oauth/token',
      oidc: false,
      requireHttps: false
    });



  }





  login(username: string, password: string) {
    return this.oauthService.fetchTokenUsingPasswordFlow(
      username,
      password,

    );
  }

  logout(){
    this.oauthService.logOut();
  }

  getAccesssToken(){
    return this.oauthService.getAccessToken();
  }

  isLoggedIn(){
    return this.oauthService.hasValidAccessToken();
  }
  refreshToken(): Promise<any> {
    const refreshToken = this.oauthService.getRefreshToken();
    if (!refreshToken) {
      alert("No refresh tokens available");
      return Promise.reject("No refresh token available");
    }

    const body = new HttpParams()
      .set("grant_type", "refresh_token")
      .set("refresh_token", refreshToken)

      .set("client_id", "frontend-client")
      .set("client_secret", "secret");

    return this.http.post<any>("http://localhost:8081/oauth/token", body.toString(), {
      headers: new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' })
    }).toPromise().then(res => {
      this.oauthService.storeAccessTokenPublic(
        res.access_token,
        res.refresh_token,
        res.expires_in,
        res.scope
      );
      console.log("The res is ",res)
      return res;
    });
  }
}
