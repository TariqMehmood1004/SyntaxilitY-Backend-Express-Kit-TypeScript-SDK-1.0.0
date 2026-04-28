import { z } from 'zod';
import { BaseService } from '../base-service';
import { ContentType, HttpResponse, SdkConfig } from '../../http/types';
import { RequestBuilder } from '../../http/transport/request-builder';
import { SerializationStyle } from '../../http/serialization/base-serializer';
import { ThrowableError } from '../../http/errors/throwable-error';
import { Environment } from '../../http/environment';
import { RefreshTokenRequest, refreshTokenRequestRequest } from './models/refresh-token-request';

/**
 * Service class for TokenizationService operations.
 * Provides methods to interact with TokenizationService-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class TokenizationService extends BaseService {
  protected refreshTokenConfig: Partial<SdkConfig> = { environment: Environment.LOCALHOST3000 };

  /**
   * Sets method-level configuration for refreshToken.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setRefreshTokenConfig(config: Partial<SdkConfig>): this {
    this.refreshTokenConfig = config;
    return this;
  }

  /**
   *
   * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
   * @returns {Promise<HttpResponse<any>>} - OK
   */
  async refreshToken(body: RefreshTokenRequest, requestConfig?: Partial<SdkConfig>): Promise<any> {
    const resolvedConfig = this.getResolvedConfig(this.refreshTokenConfig, requestConfig);
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('POST')
      .setPath('/api/v1.0/token/refresh')
      .setRequestSchema(refreshTokenRequestRequest)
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
}
