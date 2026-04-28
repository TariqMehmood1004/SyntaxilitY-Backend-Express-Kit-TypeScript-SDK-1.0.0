import { z } from 'zod';
import { BaseService } from '../base-service';
import { ContentType, HttpResponse, SdkConfig } from '../../http/types';
import { RequestBuilder } from '../../http/transport/request-builder';
import { SerializationStyle } from '../../http/serialization/base-serializer';
import { ThrowableError } from '../../http/errors/throwable-error';
import { Environment } from '../../http/environment';
import {
  GetAllReadNotificationsParams,
  GetAllUnreadNotificationsParams,
  ReadNotificationParams,
} from './request-params';

/**
 * Service class for NotificationsService operations.
 * Provides methods to interact with NotificationsService-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class NotificationsService extends BaseService {
  protected getAllUnreadNotificationsConfig: Partial<SdkConfig> = {
    environment: Environment.LOCALHOST3000,
  };

  protected getAllReadNotificationsConfig: Partial<SdkConfig> = {
    environment: Environment.LOCALHOST3000,
  };

  protected readNotificationConfig: Partial<SdkConfig> = { environment: Environment.LOCALHOST3000 };

  /**
   * Sets method-level configuration for getAllUnreadNotifications.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setGetAllUnreadNotificationsConfig(config: Partial<SdkConfig>): this {
    this.getAllUnreadNotificationsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getAllReadNotifications.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setGetAllReadNotificationsConfig(config: Partial<SdkConfig>): this {
    this.getAllReadNotificationsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for readNotification.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setReadNotificationConfig(config: Partial<SdkConfig>): this {
    this.readNotificationConfig = config;
    return this;
  }

  /**
   *
   * @param {string} [params.page] -
   * @param {string} [params.limit] -
   * @param {string} [params.search] -
   * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
   * @returns {Promise<HttpResponse<any>>} - OK
   */
  async getAllUnreadNotifications(
    params?: GetAllUnreadNotificationsParams,
    requestConfig?: Partial<SdkConfig>,
  ): Promise<any> {
    const resolvedConfig = this.getResolvedConfig(
      this.getAllUnreadNotificationsConfig,
      requestConfig,
    );
    z.object({
      page: z.string().optional().nullable(),
      limit: z.string().optional().nullable(),
      search: z.string().optional().nullable(),
    }).parse(params ?? {});
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('GET')
      .setPath('/api/v1.0/notifications/unread')
      .setRequestSchema(z.any())
      .addApiKeyAuth(resolvedConfig?.apiKey)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: z.any(),
        contentType: ContentType.Json,
        status: 200,
      })
      .addQueryParam({
        key: 'page',
        value: params?.page,
      })
      .addQueryParam({
        key: 'limit',
        value: params?.limit,
      })
      .addQueryParam({
        key: 'search',
        value: params?.search,
      })
      .build();
    return this.client.callDirect<any>(request);
  }

  /**
   *
   * @param {string} [params.page] -
   * @param {string} [params.limit] -
   * @param {string} [params.search] -
   * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
   * @returns {Promise<HttpResponse<any>>} - OK
   */
  async getAllReadNotifications(
    params?: GetAllReadNotificationsParams,
    requestConfig?: Partial<SdkConfig>,
  ): Promise<any> {
    const resolvedConfig = this.getResolvedConfig(
      this.getAllReadNotificationsConfig,
      requestConfig,
    );
    z.object({
      page: z.string().optional().nullable(),
      limit: z.string().optional().nullable(),
      search: z.string().optional().nullable(),
    }).parse(params ?? {});
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('GET')
      .setPath('/api/v1.0/notifications/read')
      .setRequestSchema(z.any())
      .addApiKeyAuth(resolvedConfig?.apiKey)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: z.any(),
        contentType: ContentType.Json,
        status: 200,
      })
      .addQueryParam({
        key: 'page',
        value: params?.page,
      })
      .addQueryParam({
        key: 'limit',
        value: params?.limit,
      })
      .addQueryParam({
        key: 'search',
        value: params?.search,
      })
      .build();
    return this.client.callDirect<any>(request);
  }

  /**
   *
   * @param {string} [params.notificationId] -
   * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
   * @returns {Promise<HttpResponse<any>>} - OK
   */
  async readNotification(
    params?: ReadNotificationParams,
    requestConfig?: Partial<SdkConfig>,
  ): Promise<any> {
    const resolvedConfig = this.getResolvedConfig(this.readNotificationConfig, requestConfig);
    z.object({ notificationId: z.string().optional().nullable() }).parse(params ?? {});
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('PUT')
      .setPath('/api/v1.0/notifications/read')
      .setRequestSchema(z.any())
      .addApiKeyAuth(resolvedConfig?.apiKey)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: z.any(),
        contentType: ContentType.Json,
        status: 200,
      })
      .addQueryParam({
        key: 'notification_id',
        value: params?.notificationId,
      })
      .build();
    return this.client.callDirect<any>(request);
  }
}
