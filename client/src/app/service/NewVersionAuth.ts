import { Injectable } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';

@Injectable({ providedIn: 'root' })
export class NewVersionAuth extends OAuthService {
  public storeAccessTokenPublic(    accessToken: string,
                                    refreshToken: string,
                                    expiresIn: number,
                                    grantedScopes: string,
                                    customParameters?: Map<string, string>) {
    super.storeAccessTokenResponse(
      accessToken,    // the token response object
      refreshToken,    // isTokenResponse (false for password grant)
      expiresIn,
      grantedScopes,
      customParameters
    );
  }
}
