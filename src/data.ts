import { z } from 'zod';

export const planObject = z.object({
  steps: z
    .array(z.string())
    .describe('different steps to follow, should be in sored order'),
});

export const responseObject = z.object({
  response: z.string().describe('Response to user.'),
});

export const timeObj = z.object({
  time: z.string().describe('current time')
})
