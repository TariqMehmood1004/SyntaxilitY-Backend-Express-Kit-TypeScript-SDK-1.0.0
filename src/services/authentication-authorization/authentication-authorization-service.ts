import { z } from 'zod';
import { BaseService } from '../base-service';
import { ContentType, HttpResponse, SdkConfig } from '../../http/types';
import { RequestBuilder } from '../../http/transport/request-builder';
import { SerializationStyle } from '../../http/serialization/base-serializer';
import { ThrowableError } from '../../http/errors/throwable-error';
import { Environment } from '../../http/environment';
import { LoginRequest, loginRequestRequest } from './models/login-request';

/**
 * Service class for AuthenticationAuthorizationService operations.
 * Provides methods to interact with AuthenticationAuthorizationService-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AuthenticationAuthorizationService extends BaseService {
  protected loginConfig: Partial<SdkConfig> = { environment: Environment.LOCALHOST5000 };

  protected logoutConfig: Partial<SdkConfig> = { environment: Environment.LOCALHOST3000 };

  protected userActivateDeActivateConfig: Partial<SdkConfig> = {
    environment: Environment.LOCALHOST3000,
  };

  protected checkCurrentAuthConfig: Partial<SdkConfig> = { environment: Environment.LOCALHOST3000 };

  /**
   * Sets method-level configuration for login.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setLoginConfig(config: Partial<SdkConfig>): this {
    this.loginConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for logout.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setLogoutConfig(config: Partial<SdkConfig>): this {
    this.logoutConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for userActivateDeActivate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setUserActivateDeActivateConfig(config: Partial<SdkConfig>): this {
    this.userActivateDeActivateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for checkCurrentAuth.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setCheckCurrentAuthConfig(config: Partial<SdkConfig>): this {
    this.checkCurrentAuthConfig = config;
    return this;
  }

  /**
   *
   * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
   * @returns {Promise<HttpResponse<any>>} - OK
   */
  async login(body: LoginRequest, requestConfig?: Partial<SdkConfig>): Promise<any> {
    const resolvedConfig = this.getResolvedConfig(this.loginConfig, requestConfig);
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('POST')
      .setPath('/api/v1.0/auth/login')
      .setRequestSchema(loginRequestRequest)
      .addApiKeyAuth(resolvedConfig?.apiKey)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: z.any(),
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(body)
      .build();
    return this.client.callDirect<any>(request);
  }

  /**
   *
   * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
   * @returns {Promise<HttpResponse<any>>} - OK
   */
  async logout(requestConfig?: Partial<SdkConfig>): Promise<any> {
    const resolvedConfig = this.getResolvedConfig(this.logoutConfig, requestConfig);
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('POST')
      .setPath('/api/v1.0/auth/logout')
      .setRequestSchema(z.any())
      .addApiKeyAuth(resolvedConfig?.apiKey, 'authorization')
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: z.any(),
        contentType: ContentType.Json,
        status: 200,
      })
      .build();
    return this.client.callDirect<any>(request);
  }

  /**
   *
   * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
   * @returns {Promise<HttpResponse<any>>} - OK
   */
  async userActivateDeActivate(requestConfig?: Partial<SdkConfig>): Promise<any> {
    const resolvedConfig = this.getResolvedConfig(this.userActivateDeActivateConfig, requestConfig);
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('PUT')
      .setPath('/api/v1.0/users/activate-deactivate/7')
      .setRequestSchema(z.any())
      .addApiKeyAuth(resolvedConfig?.apiKey)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: z.any(),
        contentType: ContentType.Json,
        status: 200,
      })
      .build();
    return this.client.callDirect<any>(request);
  }

  /**
   *
   * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
   * @returns {Promise<HttpResponse<any>>} - OK
   */
  async checkCurrentAuth(requestConfig?: Partial<SdkConfig>): Promise<any> {
    const resolvedConfig = this.getResolvedConfig(this.checkCurrentAuthConfig, requestConfig);
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('GET')
      .setPath('/api/v1.0/auth')
      .setRequestSchema(z.any())
      .addApiKeyAuth(resolvedConfig?.apiKey)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: z.any(),
        contentType: ContentType.Json,
        status: 200,
      })
      .build();
    return this.client.callDirect<any>(request);
  }
}
