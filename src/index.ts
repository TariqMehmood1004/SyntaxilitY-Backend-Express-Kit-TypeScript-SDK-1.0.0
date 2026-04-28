import { Environment } from './http/environment';
import { SdkConfig } from './http/types';
import { RolesService } from './services/roles';
import { UsersService } from './services/users';
import { AuthenticationAuthorizationService } from './services/authentication-authorization';
import { TokenizationService } from './services/tokenization';
import { NotificationsService } from './services/notifications';
import { JazzcashService } from './services/jazzcash';
import { OceanPaymentService } from './services/ocean-payment';

export * from './services/roles';
export * from './services/users';
export * from './services/authentication-authorization';
export * from './services/tokenization';
export * from './services/notifications';
export * from './services/jazzcash';
export * from './services/ocean-payment';

export * from './http';
export { Environment } from './http/environment';

export class SyntaxilitYBackendExpressKit {
  public readonly roles: RolesService;

  public readonly users: UsersService;

  public readonly authenticationAuthorization: AuthenticationAuthorizationService;

  public readonly tokenization: TokenizationService;

  public readonly notifications: NotificationsService;

  public readonly jazzcash: JazzcashService;

  public readonly oceanPayment: OceanPaymentService;

  constructor(public config: SdkConfig) {
    this.roles = new RolesService(this.config);

    this.users = new UsersService(this.config);

    this.authenticationAuthorization = new AuthenticationAuthorizationService(this.config);

    this.tokenization = new TokenizationService(this.config);

    this.notifications = new NotificationsService(this.config);

    this.jazzcash = new JazzcashService(this.config);

    this.oceanPayment = new OceanPaymentService(this.config);
  }

  set baseUrl(baseUrl: string) {
    this.roles.baseUrl = baseUrl;
    this.users.baseUrl = baseUrl;
    this.authenticationAuthorization.baseUrl = baseUrl;
    this.tokenization.baseUrl = baseUrl;
    this.notifications.baseUrl = baseUrl;
    this.jazzcash.baseUrl = baseUrl;
    this.oceanPayment.baseUrl = baseUrl;
  }

  set environment(environment: Environment) {
    this.roles.baseUrl = environment;
    this.users.baseUrl = environment;
    this.authenticationAuthorization.baseUrl = environment;
    this.tokenization.baseUrl = environment;
    this.notifications.baseUrl = environment;
    this.jazzcash.baseUrl = environment;
    this.oceanPayment.baseUrl = environment;
  }

  set timeoutMs(timeoutMs: number) {
    this.roles.timeoutMs = timeoutMs;
    this.users.timeoutMs = timeoutMs;
    this.authenticationAuthorization.timeoutMs = timeoutMs;
    this.tokenization.timeoutMs = timeoutMs;
    this.notifications.timeoutMs = timeoutMs;
    this.jazzcash.timeoutMs = timeoutMs;
    this.oceanPayment.timeoutMs = timeoutMs;
  }

  set apiKey(apiKey: string) {
    this.roles.apiKey = apiKey;
    this.users.apiKey = apiKey;
    this.authenticationAuthorization.apiKey = apiKey;
    this.tokenization.apiKey = apiKey;
    this.notifications.apiKey = apiKey;
    this.jazzcash.apiKey = apiKey;
    this.oceanPayment.apiKey = apiKey;
  }

  set apiKeyHeader(apiKeyHeader: string) {
    this.roles.apiKeyHeader = apiKeyHeader;
    this.users.apiKeyHeader = apiKeyHeader;
    this.authenticationAuthorization.apiKeyHeader = apiKeyHeader;
    this.tokenization.apiKeyHeader = apiKeyHeader;
    this.notifications.apiKeyHeader = apiKeyHeader;
    this.jazzcash.apiKeyHeader = apiKeyHeader;
    this.oceanPayment.apiKeyHeader = apiKeyHeader;
  }
}

// c029837e0e474b76bc487506e8799df5e3335891efe4fb02bda7a1441840310c
