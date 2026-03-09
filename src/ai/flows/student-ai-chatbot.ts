'use server';
/**
 * @fileOverview An AI chatbot for students to answer study-related questions and generate relevant educational images.
 *
 * - studentAiChatbot - A function that handles student's AI chatbot interaction.
 * - StudentAIChatbotInput - The input type for the studentAiChatbot function.
 * - StudentAIChatbotOutput - The return type for the studentAiChatbot function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StudentAIChatbotInputSchema = z.object({
  question: z.string().describe("The student's study-related question."),
  generateImage: z.boolean().optional().default(false).describe("Whether to generate an educational image relevant to the answer."),
});
export type StudentAIChatbotInput = z.infer<typeof StudentAIChatbotInputSchema>;

const StudentAIChatbotOutputSchema = z.object({
  answer: z.string().describe("The AI chatbot's answer to the student's question."),
  imageUrl: z.string().url().optional().describe("URL of the generated educational image, if requested."),
});
export type StudentAIChatbotOutput = z.infer<typeof StudentAIChatbotOutputSchema>;

// The prompt schema for the LLM that generates text and potentially an image description
const ChatbotResponseSchema = z.object({
  answer: z.string().describe("The comprehensive answer to the student's question."),
  image_prompt: z.string().optional().describe("A concise prompt for generating an educational image relevant to the answer. Only provide if 'generateImage' is true."),
});

const studentChatPrompt = ai.definePrompt({
  name: 'studentChatPrompt',
  input: { schema: StudentAIChatbotInputSchema },
  output: { schema: ChatbotResponseSchema },
  prompt: `You are an educational AI assistant for college students.
Answer the student's study-related question clearly and comprehensively.

Question: {{{question}}}

{{#if generateImage}}
Also, provide a concise, single-sentence image generation prompt that would create an educational image related to your answer. This prompt should be suitable for a text-to-image model.
For example, if the answer is about photosynthesis, the image prompt could be: "A diagram illustrating the process of photosynthesis with sunlight, water, and carbon dioxide entering a plant, and oxygen and glucose being produced."
{{/if}}

Please format your response as a JSON object with 'answer' and optionally 'image_prompt' fields.`,
});

const studentAiChatbotFlow = ai.defineFlow(
  {
    name: 'studentAiChatbotFlow',
    inputSchema: StudentAIChatbotInputSchema,
    outputSchema: StudentAIChatbotOutputSchema,
  },
  async (input) => {
    const { output } = await studentChatPrompt(input);

    if (!output || !output.answer) {
      throw new Error("Failed to get an answer from the AI chatbot.");
    }

    let imageUrl: string | undefined;

    if (input.generateImage && output.image_prompt) {
      try {
        const imageGenerationResponse = await ai.generate({
          model: 'googleai/imagen-4.0-fast-generate-001', // Using Imagen for text-to-image
          prompt: output.image_prompt,
          config: {
            // Optional: Adjust image generation settings if needed
          },
        });

        if (imageGenerationResponse.media && imageGenerationResponse.media.url) {
          imageUrl = imageGenerationResponse.media.url;
        } else {
          console.warn('Image generation requested but no media URL found.');
        }
      } catch (error) {
        console.error('Error generating image:', error);
        // If image generation fails, proceed without an image
      }
    }

    return {
      answer: output.answer,
      imageUrl,
    };
  }
);

export async function studentAiChatbot(input: StudentAIChatbotInput): Promise<StudentAIChatbotOutput> {
  return studentAiChatbotFlow(input);
}
