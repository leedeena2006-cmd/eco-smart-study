'use server';
/**
 * @fileOverview This file implements the Genkit flow for the Teacher AI Content Creator.
 * It provides an AI assistant that can generate study notes, quizzes, and study guides
 * based on a given topic or content.
 *
 * - teacherAIContentCreator - The main function to call the AI content creation flow.
 * - TeacherAIContentCreatorInput - The input type for the flow.
 * - TeacherAIContentCreatorOutput - The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const TeacherAIContentCreatorInputSchema = z.object({
  topic: z.string().describe('The main topic for which content needs to be generated.'),
  content: z.string().optional().describe('Optional detailed content or text to base the generation on. If not provided, the AI will use its general knowledge about the topic.'),
});
export type TeacherAIContentCreatorInput = z.infer<typeof TeacherAIContentCreatorInputSchema>;

// Output Schema for Quiz Question
const QuizQuestionSchema = z.object({
  question: z.string().describe('The quiz question.'),
  options: z.array(z.string()).min(2).max(5).describe('An array of possible answers for the question.'),
  answer: z.string().describe('The correct answer for the question. Must be one of the options.'),
});

// Output Schema
const TeacherAIContentCreatorOutputSchema = z.object({
  notes: z.string().describe('Comprehensive study notes for the given topic or content.'),
  quiz: z.array(QuizQuestionSchema).min(3).max(10).describe('A list of multiple-choice quiz questions with options and the correct answer.'),
  studyGuide: z.string().describe('A structured study guide outlining key concepts, learning objectives, and potential discussion points.'),
});
export type TeacherAIContentCreatorOutput = z.infer<typeof TeacherAIContentCreatorOutputSchema>;

/**
 * Calls the Teacher AI Content Creator flow to generate study notes, quizzes, and study guides.
 * @param input The input containing the topic and optional content.
 * @returns A promise that resolves to the generated notes, quiz, and study guide.
 */
export async function teacherAIContentCreator(input: TeacherAIContentCreatorInput): Promise<TeacherAIContentCreatorOutput> {
  return teacherAIContentCreatorFlow(input);
}

// Define the prompt
const teacherAIContentCreatorPrompt = ai.definePrompt({
  name: 'teacherAIContentCreatorPrompt',
  input: { schema: TeacherAIContentCreatorInputSchema },
  output: { schema: TeacherAIContentCreatorOutputSchema },
  prompt: `You are an AI assistant designed to help teachers create educational content.
Your task is to generate comprehensive study notes, a multiple-choice quiz, and a structured study guide based on the provided topic and/or content.

---
Topic: {{{topic}}}
{{#if content}}
Content:
{{{content}}}
{{/if}}
---

Instructions:
1.  **Study Notes**: Provide comprehensive and detailed study notes on the topic.
2.  **Quiz**: Create a multiple-choice quiz with 3-10 questions. Each question should have 2-5 options, and the correct answer must be one of the provided options.
3.  **Study Guide**: Generate a structured study guide that includes key concepts, learning objectives, and potential discussion points for the topic.

Ensure the output is directly parsable as JSON, strictly adhering to the provided JSON schema. Do not include any additional text or formatting outside the JSON object.`,
});

// Define the flow
const teacherAIContentCreatorFlow = ai.defineFlow(
  {
    name: 'teacherAIContentCreatorFlow',
    inputSchema: TeacherAIContentCreatorInputSchema,
    outputSchema: TeacherAIContentCreatorOutputSchema,
  },
  async (input) => {
    const {output} = await teacherAIContentCreatorPrompt(input);
    if (!output) {
        throw new Error("AI did not return any output for content creation.");
    }
    return output;
  }
);
