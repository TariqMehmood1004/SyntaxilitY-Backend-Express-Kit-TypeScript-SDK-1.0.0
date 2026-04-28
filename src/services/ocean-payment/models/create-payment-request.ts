import { z } from 'zod';

/**
 * Zod schema for the CreatePaymentRequest model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const createPaymentRequest = z.lazy(() => {
  return z.object({
    orderNumber: z.string().optional().nullable(),
    amount: z.string().optional().nullable(),
    currency: z.string().optional().nullable(),
    firstName: z.string().optional().nullable(),
    lastName: z.string().optional().nullable(),
    email: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
    city: z.string().optional().nullable(),
    address: z.string().optional().nullable(),
    zip: z.string().optional().nullable(),
    productName: z.string().optional().nullable(),
  });
});

/**
 *
 * @typedef  {CreatePaymentRequest} createPaymentRequest
 * @property {string}
 * @property {string}
 * @property {string}
 * @property {string}
 * @property {string}
 * @property {string}
 * @property {string}
 * @property {string}
 * @property {string}
 * @property {string}
 * @property {string}
 */
export type CreatePaymentRequest = z.infer<typeof createPaymentRequest>;

/**
 * Zod schema for mapping API responses to the CreatePaymentRequest application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const createPaymentRequestResponse = z.lazy(() => {
  return z
    .object({
      orderNumber: z.string().optional().nullable(),
      amount: z.string().optional().nullable(),
      currency: z.string().optional().nullable(),
      firstName: z.string().optional().nullable(),
      lastName: z.string().optional().nullable(),
      email: z.string().optional().nullable(),
      phone: z.string().optional().nullable(),
      city: z.string().optional().nullable(),
      address: z.string().optional().nullable(),
      zip: z.string().optional().nullable(),
      productName: z.string().optional().nullable(),
    })
    .transform((data) => ({
      orderNumber: data['orderNumber'],
      amount: data['amount'],
      currency: data['currency'],
      firstName: data['firstName'],
      lastName: data['lastName'],
      email: data['email'],
      phone: data['phone'],
      city: data['city'],
      address: data['address'],
      zip: data['zip'],
      productName: data['productName'],
    }));
});

/**
 * Zod schema for mapping the CreatePaymentRequest application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const createPaymentRequestRequest = z.lazy(() => {
  return z
    .object({
      orderNumber: z.string().optional().nullable(),
      amount: z.string().optional().nullable(),
      currency: z.string().optional().nullable(),
      firstName: z.string().optional().nullable(),
      lastName: z.string().optional().nullable(),
      email: z.string().optional().nullable(),
      phone: z.string().optional().nullable(),
      city: z.string().optional().nullable(),
      address: z.string().optional().nullable(),
      zip: z.string().optional().nullable(),
      productName: z.string().optional().nullable(),
    })
    .transform((data) => ({
      orderNumber: data['orderNumber'],
      amount: data['amount'],
      currency: data['currency'],
      firstName: data['firstName'],
      lastName: data['lastName'],
      email: data['email'],
      phone: data['phone'],
      city: data['city'],
      address: data['address'],
      zip: data['zip'],
      productName: data['productName'],
    }));
});
