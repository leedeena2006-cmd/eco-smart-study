'use server';
/**
 * @fileOverview An AI chatbot for students that follows a specific "Work Process": 
 * Providing detailed academic notes first, followed by a concise "some notes" recap.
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
  introduction: z.string().describe("A brief, friendly greeting and contextual opening."),
  detailedNotes: z.string().describe("Comprehensive study notes on the topic."),
  quickRecap: z.string().describe("A concise 'some notes' summary or highlights."),
  imageUrl: z.string().url().optional().describe("URL of the generated educational image, if requested."),
});
export type StudentAIChatbotOutput = z.infer<typeof StudentAIChatbotOutputSchema>;

// The prompt schema for the LLM to strictly follow the work process
const ChatbotResponseSchema = z.object({
  introduction: z.string().describe("A short sentence introducing the topic (e.g., 'Let's dive into the fascinating world of photosynthesis!')."),
  detailed_notes: z.string().describe("A deep dive into the topic with structured explanation, definitions, and key concepts."),
  quick_recap: z.string().describe("A short 'some notes' section with 3-5 key bullet points for quick review."),
  image_prompt: z.string().optional().describe("A concise prompt for generating an educational diagram. Only provide if 'generateImage' is true."),
});

const studentChatPrompt = ai.definePrompt({
  name: 'studentChatPrompt',
  input: { schema: StudentAIChatbotInputSchema },
  output: { schema: ChatbotResponseSchema },
  prompt: `You are an elite academic tutor for the Eco-Smart Study platform. Your goal is to help college students master complex concepts through a clear and consistent **Work Process**.

When a student asks a question, your response MUST be structured in these two distinct parts:

1. **Detailed Study Notes**: 
   - Provide a comprehensive, academic, and structured explanation.
   - Use professional terminology but explain it clearly.
   - Organize with logical sections (use text headers like 'Core Concept', 'Mechanisms', 'Importance').

2. **Quick Recap ("Some Notes")**:
   - Provide a very short, punchy summary of the absolute essentials.
   - Use exactly 3-5 bullet points.
   - This is for the student to read 5 minutes before an exam.

Student Topic/Question: {{{question}}}

{{#if generateImage}}
Generate a short, descriptive prompt for an educational illustration or diagram that would complement these notes. Focus on clarity and academic accuracy.
{{/if}}

Ensure your tone is encouraging, academic, and efficient. Return only the requested JSON structure.`,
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
      introduction: output.introduction,
      detailedNotes: output.detailed_notes,
      quickRecap: output.quick_recap,
      imageUrl,
    };
  }
);

export async function studentAiChatbot(input: StudentAIChatbotInput): Promise<StudentAIChatbotOutput> {
  return studentAiChatbotFlow(input);
}
