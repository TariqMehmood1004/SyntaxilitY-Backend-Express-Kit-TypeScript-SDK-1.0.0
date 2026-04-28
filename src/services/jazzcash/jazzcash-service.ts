import { z } from 'zod';
import { BaseService } from '../base-service';
import { ContentType, HttpResponse, SdkConfig } from '../../http/types';
import { RequestBuilder } from '../../http/transport/request-builder';
import { SerializationStyle } from '../../http/serialization/base-serializer';
import { ThrowableError } from '../../http/errors/throwable-error';
import { Environment } from '../../http/environment';
import { PayRequest, payRequestRequest } from './models/pay-request';

/**
 * Service class for JazzcashService operations.
 * Provides methods to interact with JazzcashService-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class JazzcashService extends BaseService {
  protected payConfig: Partial<SdkConfig> = { environment: Environment.LOCALHOST5000 };

  /**
   * Sets method-level configuration for pay.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setPayConfig(config: Partial<SdkConfig>): this {
    this.payConfig = config;
    return this;
  }

  /**
   *
   * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
   * @returns {Promise<HttpResponse<any>>} - OK
   */
  async pay(body: PayRequest, requestConfig?: Partial<SdkConfig>): Promise<any> {
    const resolvedConfig = this.getResolvedConfig(this.payConfig, requestConfig);
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('POST')
      .setPath('/api/v1.0/jazzcash/pay')
      .setRequestSchema(payRequestRequest)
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
