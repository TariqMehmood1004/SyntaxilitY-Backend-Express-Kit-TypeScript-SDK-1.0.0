import { z } from 'zod';

/**
 * Zod schema for the PayRequest model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const payRequest = z.lazy(() => {
  return z.object({
    amount: z.number().optional().nullable(),
    currency: z.string().optional().nullable(),
    returnUrl: z.string().optional().nullable(),
    customerMobile: z.string().optional().nullable(),
    customerEmail: z.string().optional().nullable(),
  });
});

/**
 *
 * @typedef  {PayRequest} payRequest
 * @property {number}
 * @property {string}
 * @property {string}
 * @property {string}
 * @property {string}
 */
export type PayRequest = z.infer<typeof payRequest>;

/**
 * Zod schema for mapping API responses to the PayRequest application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const payRequestResponse = z.lazy(() => {
  return z
    .object({
      amount: z.number().optional().nullable(),
      currency: z.string().optional().nullable(),
      returnUrl: z.string().optional().nullable(),
      customerMobile: z.string().optional().nullable(),
      customerEmail: z.string().optional().nullable(),
    })
    .transform((data) => ({
      amount: data['amount'],
      currency: data['currency'],
      returnUrl: data['returnUrl'],
      customerMobile: data['customerMobile'],
      customerEmail: data['customerEmail'],
    }));
});

/**
 * Zod schema for mapping the PayRequest application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const payRequestRequest = z.lazy(() => {
  return z
    .object({
      amount: z.number().optional().nullable(),
      currency: z.string().optional().nullable(),
      returnUrl: z.string().optional().nullable(),
      customerMobile: z.string().optional().nullable(),
      customerEmail: z.string().optional().nullable(),
    })
    .transform((data) => ({
      amount: data['amount'],
      currency: data['currency'],
      returnUrl: data['returnUrl'],
      customerMobile: data['customerMobile'],
      customerEmail: data['customerEmail'],
    }));
});
