'use server';

/**
 * @fileOverview A flow to manually request an irrigation or fertilization recommendation for a specific farm.
 *
 * - requestManualRecommendation - A function that handles the manual recommendation request.
 * - RequestManualRecommendationInput - The input type for the requestManualRecommendation function.
 * - RecommendationOutput - The return type for the requestManualRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RequestManualRecommendationInputSchema = z.object({
  farmId: z.string().describe('The ID of the farm to generate a recommendation for.'),
  modelPreference: z.string().describe('The preferred model to use for generating the recommendation (e.g., rule-based, ML).'),
  reason: z.string().describe('The reason for requesting the manual recommendation.'),
});

export type RequestManualRecommendationInput = z.infer<typeof RequestManualRecommendationInputSchema>;

const RecommendationOutputSchema = z.object({
  irrigationVolumeL: z.number().describe('The recommended irrigation volume in liters.'),
  fertilizerDoseKg: z.number().describe('The recommended fertilizer dose in kilograms per hectare.'),
  confidence: z.number().describe('The confidence level of the recommendation (0-1).'),
  reason: z.string().describe('The reasons of the recommendation.'),
});

export type RecommendationOutput = z.infer<typeof RecommendationOutputSchema>;

export async function requestManualRecommendation(
  input: RequestManualRecommendationInput
): Promise<RecommendationOutput> {
  return requestManualRecommendationFlow(input);
}

const recommendationPrompt = ai.definePrompt({
  name: 'recommendationPrompt',
  input: {
    schema: RequestManualRecommendationInputSchema,
  },
  output: {schema: RecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor providing irrigation and fertilization recommendations for farms.

  Based on the provided farm ID, preferred model, and reason for the request, generate a recommendation.
  Consider sensor data, weather forecasts, and AI models when formulating your recommendation.

  Farm ID: {{{farmId}}}
  Model Preference: {{{modelPreference}}}
  Reason: {{{reason}}}
  `,
});

const requestManualRecommendationFlow = ai.defineFlow(
  {
    name: 'requestManualRecommendationFlow',
    inputSchema: RequestManualRecommendationInputSchema,
    outputSchema: RecommendationOutputSchema,
  },
  async input => {
    const {output} = await recommendationPrompt(input);
    return output!;
  }
);
