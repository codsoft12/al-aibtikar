import { z } from 'zod';

export const localeSchema = z.enum(['en', 'ar']);
export type Locale = z.infer<typeof localeSchema>;

export const requestIdSchema = z.string().min(1);

export const apiErrorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    requestId: requestIdSchema,
    fieldErrors: z.record(z.string(), z.array(z.string())).optional(),
    retryAfter: z.number().int().positive().optional(),
  }),
});

export type ApiErrorResponse = z.infer<typeof apiErrorSchema>;

export const healthResponseSchema = z.object({
  data: z.object({
    service: z.literal('al-aibtikar-api'),
    status: z.literal('ok'),
    timestamp: z.iso.datetime(),
  }),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;
