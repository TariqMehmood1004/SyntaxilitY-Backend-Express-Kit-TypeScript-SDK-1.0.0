import { z } from 'zod';

/**
 * Zod schema for the PostRequest model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const postRequest = z.lazy(() => {
  return z.object({
    username: z.string().optional().nullable(),
    email: z.string().optional().nullable(),
    password: z.string().optional().nullable(),
    roleId: z.number().optional().nullable(),
  });
});

/**
 *
 * @typedef  {PostRequest} postRequest
 * @property {string}
 * @property {string}
 * @property {string}
 * @property {number}
 */
export type PostRequest = z.infer<typeof postRequest>;

/**
 * Zod schema for mapping API responses to the PostRequest application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const postRequestResponse = z.lazy(() => {
  return z
    .object({
      username: z.string().optional().nullable(),
      email: z.string().optional().nullable(),
      password: z.string().optional().nullable(),
      role_id: z.number().optional().nullable(),
    })
    .transform((data) => ({
      username: data['username'],
      email: data['email'],
      password: data['password'],
      roleId: data['role_id'],
    }));
});

/**
 * Zod schema for mapping the PostRequest application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const postRequestRequest = z.lazy(() => {
  return z
    .object({
      username: z.string().optional().nullable(),
      email: z.string().optional().nullable(),
      password: z.string().optional().nullable(),
      roleId: z.number().optional().nullable(),
    })
    .transform((data) => ({
      username: data['username'],
      email: data['email'],
      password: data['password'],
      role_id: data['roleId'],
    }));
});
