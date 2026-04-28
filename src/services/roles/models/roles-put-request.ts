import { z } from 'zod';

/**
 * Zod schema for the RolesPutRequest model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const rolesPutRequest = z.lazy(() => {
  return z.object({
    name: z.string().optional().nullable(),
  });
});

/**
 *
 * @typedef  {RolesPutRequest} rolesPutRequest
 * @property {string}
 */
export type RolesPutRequest = z.infer<typeof rolesPutRequest>;

/**
 * Zod schema for mapping API responses to the RolesPutRequest application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const rolesPutRequestResponse = z.lazy(() => {
  return z
    .object({
      name: z.string().optional().nullable(),
    })
    .transform((data) => ({
      name: data['name'],
    }));
});

/**
 * Zod schema for mapping the RolesPutRequest application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const rolesPutRequestRequest = z.lazy(() => {
  return z
    .object({
      name: z.string().optional().nullable(),
    })
    .transform((data) => ({
      name: data['name'],
    }));
});
