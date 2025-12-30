import {AuthConfig} from 'angular-oauth2-oidc';

export const Auth:AuthConfig={
  issuer:"http://localhost:8081",
  tokenEndpoint:"http://localhost:8081/oauth/token",
  clientId:"frontend-client",
  dummyClientSecret:"secret",
  scope:"read write",
  requireHttps:false,
  strictDiscoveryDocumentValidation:false
}
