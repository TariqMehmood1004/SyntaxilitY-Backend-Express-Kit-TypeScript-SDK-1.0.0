import { z } from 'zod';

/**
 * Zod schema for the RefreshTokenRequest model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const refreshTokenRequest = z.lazy(() => {
  return z.object({
    refreshToken: z.string().optional().nullable(),
  });
});

/**
 *
 * @typedef  {RefreshTokenRequest} refreshTokenRequest
 * @property {string}
 */
export type RefreshTokenRequest = z.infer<typeof refreshTokenRequest>;

/**
 * Zod schema for mapping API responses to the RefreshTokenRequest application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const refreshTokenRequestResponse = z.lazy(() => {
  return z
    .object({
      refreshToken: z.string().optional().nullable(),
    })
    .transform((data) => ({
      refreshToken: data['refreshToken'],
    }));
});

/**
 * Zod schema for mapping the RefreshTokenRequest application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const refreshTokenRequestRequest = z.lazy(() => {
  return z
    .object({
      refreshToken: z.string().optional().nullable(),
    })
    .transform((data) => ({
      refreshToken: data['refreshToken'],
    }));
});
