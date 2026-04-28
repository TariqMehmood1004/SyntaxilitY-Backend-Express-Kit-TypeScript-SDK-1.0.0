import { z } from 'zod';
import { BaseService } from '../base-service';
import { ContentType, HttpResponse, SdkConfig } from '../../http/types';
import { RequestBuilder } from '../../http/transport/request-builder';
import { SerializationStyle } from '../../http/serialization/base-serializer';
import { ThrowableError } from '../../http/errors/throwable-error';
import { Environment } from '../../http/environment';
import { CreatePaymentRequest, createPaymentRequestRequest } from './models/create-payment-request';

/**
 * Service class for OceanPaymentService operations.
 * Provides methods to interact with OceanPaymentService-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class OceanPaymentService extends BaseService {
  protected createPaymentConfig: Partial<SdkConfig> = { environment: Environment.LOCALHOST3000 };

  /**
   * Sets method-level configuration for createPayment.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setCreatePaymentConfig(config: Partial<SdkConfig>): this {
    this.createPaymentConfig = config;
    return this;
  }

  /**
   *
   * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
   * @returns {Promise<HttpResponse<any>>} - OK
   */
  async createPayment(
    body: CreatePaymentRequest,
    requestConfig?: Partial<SdkConfig>,
  ): Promise<any> {
    const resolvedConfig = this.getResolvedConfig(this.createPaymentConfig, requestConfig);
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('POST')
      .setPath('/api/v1.0/ocean-payment/create-payment')
      .setRequestSchema(createPaymentRequestRequest)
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
