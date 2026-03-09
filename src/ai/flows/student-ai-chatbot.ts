'use server';
/**
 * @fileOverview An AI chatbot for students that follows a specific "Work Process": 
 * Providing detailed notes first, followed by a concise "some notes" recap.
 *
 * - studentAiChatbot - A function that handles student's AI chatbot interaction.
 * - StudentAIChatbotInput - The input type for the studentAiChatbot function.
 * - StudentAIChatbotOutput - The return type for the studentAiChatbot function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StudentAIChatbotInputSchema = z.object({
  question: z.string().describe("The student's study-related question or topic."),
  generateImage: z.boolean().optional().default(false).describe("Whether to generate an educational image relevant to the answer."),
});
export type StudentAIChatbotInput = z.infer<typeof StudentAIChatbotInputSchema>;

const StudentAIChatbotOutputSchema = z.object({
  detailedNotes: z.string().describe("Comprehensive study notes on the topic."),
  quickRecap: z.string().describe("A concise 'some notes' summary or highlights."),
  imageUrl: z.string().url().optional().describe("URL of the generated educational image, if requested."),
});
export type StudentAIChatbotOutput = z.infer<typeof StudentAIChatbotOutputSchema>;

// The prompt schema for the LLM to strictly follow the work process
const ChatbotResponseSchema = z.object({
  detailed_notes: z.string().describe("A deep dive into the topic with structured explanation."),
  quick_recap: z.string().describe("A short 'some notes' section with 3-5 key bullet points for quick review."),
  image_prompt: z.string().optional().describe("A concise prompt for generating an educational image. Only provide if 'generateImage' is true."),
});

const studentChatPrompt = ai.definePrompt({
  name: 'studentChatPrompt',
  input: { schema: StudentAIChatbotInputSchema },
  output: { schema: ChatbotResponseSchema },
  prompt: `You are an expert educational AI assistant. Your goal is to help college students master concepts through a specific **Work Process**.

When a student asks a question or provides a topic, you MUST follow these two steps:
1. **Detailed Study Notes**: Provide a comprehensive, structured, and academic explanation of the concept. Use clear headings and educational language.
2. **Quick Recap ("Some Notes")**: Provide a very short, punchy summary of the most critical takeaways. This section should be brief and easy to read at a glance.

Student Topic/Question: {{{question}}}

{{#if generateImage}}
Also, provide a concise, single-sentence image generation prompt that would create an educational diagram or visual aid related to your notes.
{{/if}}

Please format your response strictly as a JSON object with 'detailed_notes', 'quick_recap', and optionally 'image_prompt'.`,
});

const studentAiChatbotFlow = ai.defineFlow(
  {
    name: 'studentAiChatbotFlow',
    inputSchema: StudentAIChatbotInputSchema,
    outputSchema: StudentAIChatbotOutputSchema,
  },
  async (input) => {
    const { output } = await studentChatPrompt(input);

    if (!output) {
      throw new Error("Failed to get a response from the AI chatbot.");
    }

    let imageUrl: string | undefined;

    if (input.generateImage && output.image_prompt) {
      try {
        const imageGenerationResponse = await ai.generate({
          model: 'googleai/imagen-4.0-fast-generate-001',
          prompt: output.image_prompt,
        });

        if (imageGenerationResponse.media && imageGenerationResponse.media.url) {
          imageUrl = imageGenerationResponse.media.url;
        }
      } catch (error) {
        // Log error silently for prototype
      }
    }

    return {
      detailedNotes: output.detailed_notes,
      quickRecap: output.quick_recap,
      imageUrl,
    };
  }
);

export async function studentAiChatbot(input: StudentAIChatbotInput): Promise<StudentAIChatbotOutput> {
  return studentAiChatbotFlow(input);
}
