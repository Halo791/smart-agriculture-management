// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Automated irrigation recommendations based on sensor data, weather forecasts, and AI models.
 *
 * - getIrrigationRecommendation - A function that generates irrigation recommendations.
 * - IrrigationRecommendationInput - The input type for the getIrrigationRecommendation function.
 * - IrrigationRecommendationOutput - The return type for the getIrrigationRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IrrigationRecommendationInputSchema = z.object({
  farmId: z.string().describe('The ID of the farm for which to generate the recommendation.'),
  sensorData: z.object({
    moisture: z.number().describe('Soil moisture level.'),
    temperature: z.number().describe('Soil temperature in Celsius.'),
    ec: z.number().describe('Electrical conductivity of the soil.'),
    pH: z.number().describe('Soil pH level.'),
  }).describe('Real-time sensor data from the farm.'),
  weatherForecast: z.object({
    temperature: z.number().describe('Predicted average temperature in Celsius.'),
    precipitation: z.number().describe('Predicted precipitation in millimeters.'),
    humidity: z.number().describe('Predicted average humidity.'),
  }).describe('Weather forecast for the next 24 hours.'),
  cropType: z.string().describe('The type of crop being grown on the farm.'),
  soilType: z.string().describe('The type of soil on the farm.'),
  aiModelVersion: z.string().describe('The version of the AI model to use for the recommendation.'),
});
export type IrrigationRecommendationInput = z.infer<typeof IrrigationRecommendationInputSchema>;

const IrrigationRecommendationOutputSchema = z.object({
  irrigationVolumeLiters: z.number().describe('The recommended irrigation volume in liters.'),
  confidence: z.number().describe('The confidence level of the recommendation (0-1).'),
  reason: z.string().describe('The reasoning behind the recommendation.'),
});
export type IrrigationRecommendationOutput = z.infer<typeof IrrigationRecommendationOutputSchema>;

export async function getIrrigationRecommendation(input: IrrigationRecommendationInput): Promise<IrrigationRecommendationOutput> {
  return irrigationRecommendationFlow(input);
}

const irrigationRecommendationPrompt = ai.definePrompt({
  name: 'irrigationRecommendationPrompt',
  input: {schema: IrrigationRecommendationInputSchema},
  output: {schema: IrrigationRecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor. Given the following sensor data, weather forecast, crop type, and soil type, generate an irrigation recommendation.

Sensor Data:
Moisture: {{{sensorData.moisture}}}
Temperature: {{{sensorData.temperature}}}
EC: {{{sensorData.ec}}}
pH: {{{sensorData.pH}}}

Weather Forecast:
Temperature: {{{weatherForecast.temperature}}}
Precipitation: {{{weatherForecast.precipitation}}}
Humidity: {{{weatherForecast.humidity}}}

Crop Type: {{{cropType}}}
Soil Type: {{{soilType}}}

AI Model Version: {{{aiModelVersion}}}

Reason your recommendation based on these factors, and provide a confidence level (0-1) for your recommendation.

{{json irrigationVolumeLiters=number irrigationVolumeLiters.description='The recommended irrigation volume in liters.' confidence=number confidence.description='The confidence level of the recommendation (0-1).' reason=string reason.desription='The reasoning behind the recommendation.'}}`,
});

const irrigationRecommendationFlow = ai.defineFlow(
  {
    name: 'irrigationRecommendationFlow',
    inputSchema: IrrigationRecommendationInputSchema,
    outputSchema: IrrigationRecommendationOutputSchema,
  },
  async input => {
    const {output} = await irrigationRecommendationPrompt(input);
    return output!;
  }
);
