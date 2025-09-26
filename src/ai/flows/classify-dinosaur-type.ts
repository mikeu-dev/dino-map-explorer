// This is an AI-powered function to classify dinosaur types based on species names.

'use server';

/**
 * @fileOverview Classifies the type of a dinosaur based on its species name.
 *
 * - classifyDinosaurType - A function that classifies the dinosaur type.
 * - ClassifyDinosaurTypeInput - The input type for the classifyDinosaurType function.
 * - ClassifyDinosaurTypeOutput - The return type for the classifyDinosaurType function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyDinosaurTypeInputSchema = z.object({
  species: z
    .string()
    .describe('The species name of the dinosaur to classify.'),
});
export type ClassifyDinosaurTypeInput = z.infer<typeof ClassifyDinosaurTypeInputSchema>;

const ClassifyDinosaurTypeOutputSchema = z.object({
  dinosaurType: z
    .string()
    .describe('The classified type of the dinosaur (e.g., Theropoda, Sauropoda).'),
});
export type ClassifyDinosaurTypeOutput = z.infer<typeof ClassifyDinosaurTypeOutputSchema>;

export async function classifyDinosaurType(input: ClassifyDinosaurTypeInput): Promise<ClassifyDinosaurTypeOutput> {
  return classifyDinosaurTypeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyDinosaurTypePrompt',
  input: {schema: ClassifyDinosaurTypeInputSchema},
  output: {schema: ClassifyDinosaurTypeOutputSchema},
  prompt: `You are an expert paleontologist.

  Based on the species name provided, classify the dinosaur into one of the following types: Theropoda, Sauropoda, Ornithopoda, Ceratopsia, Stegosauria, Ankylosauria, or Other.

  Species Name: {{{species}}}

  Dinosaur Type:`,
});

const classifyDinosaurTypeFlow = ai.defineFlow(
  {
    name: 'classifyDinosaurTypeFlow',
    inputSchema: ClassifyDinosaurTypeInputSchema,
    outputSchema: ClassifyDinosaurTypeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
