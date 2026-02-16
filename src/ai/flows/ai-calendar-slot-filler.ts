'use server';
/**
 * @fileOverview A Genkit flow for the 'Self-healing Calendar AI'.
 *
 * - aiCalendarSlotFiller - A function that identifies suitable patients for an open slot and generates personalized outreach messages.
 * - AiCalendarSlotFillerInput - The input type for the aiCalendarSlotFiller function.
 * - AiCalendarSlotFillerOutput - The return type for the aiCalendarSlotFiller function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiCalendarSlotFillerInputSchema = z.object({
  openSlotDate: z.string().describe('The date of the open slot in YYYY-MM-DD format (e.g., 2024-07-20).'),
  openSlotTime: z.string().describe('The time of the open slot in HH:MM format (e.g., 14:30).'),
  dentistName: z.string().optional().describe('The name of the dentist for the open slot, if applicable.'),
  treatmentType: z.string().optional().describe('The type of treatment the cancelled appointment was for, if known. This helps in matching patients.'),
  patientDataJson: z
    .string()
    .describe(
      'A JSON string representing an array of potential patients. Each patient object must have: id (string), name (string), contactEmail (string, optional), contactPhone (string, optional), lastVisitDate (string, YYYY-MM-DD), outstandingTreatments (array of strings), preferences (array of strings, e.g., ["cleaning", "whitening"]), lastContactDate (string, YYYY-MM-DD, optional).'
    ),
});
export type AiCalendarSlotFillerInput = z.infer<typeof AiCalendarSlotFillerInputSchema>;

const AiCalendarSlotFillerOutputSchema = z.object({
  recommendedPatients: z.array(
    z.object({
      id: z.string().describe('The unique ID of the recommended patient.'),
      name: z.string().describe('The full name of the recommended patient.'),
    })
  ).describe('A list of patients recommended to fill the open slot.'),
  generatedMessages: z.array(
    z.object({
      patientId: z.string().describe('The ID of the patient for whom the message was generated.'),
      type: z.enum(['SMS', 'EMAIL']).describe('The type of message generated (SMS or EMAIL).'),
      recipient: z.string().describe('The contact information of the recipient (phone number for SMS, email address for EMAIL).'),
      message: z.string().describe('The personalized outreach message content.'),
    })
  ).describe('An array of personalized outreach messages generated for the recommended patients.'),
});
export type AiCalendarSlotFillerOutput = z.infer<typeof AiCalendarSlotFillerOutputSchema>;

export async function aiCalendarSlotFiller(input: AiCalendarSlotFillerInput): Promise<AiCalendarSlotFillerOutput> {
  return aiCalendarSlotFillerFlow(input);
}

const aiCalendarSlotFillerPrompt = ai.definePrompt({
  name: 'aiCalendarSlotFillerPrompt',
  input: { schema: AiCalendarSlotFillerInputSchema },
  output: { schema: AiCalendarSlotFillerOutputSchema },
  prompt: `You are an intelligent "Self-healing Calendar AI" assistant for a dental clinic. Your primary goal is to minimize chair time waste by efficiently filling cancelled appointment slots.

Your task is to analyze the provided open appointment slot details and a list of potential patients to:
1. Identify the most suitable patients for this specific open slot.
2. Generate a personalized, professional, and concise outreach message (either SMS or email) for each recommended patient, offering them the slot.

Here are the details of the open appointment slot due to a recent cancellation:
Date: {{{openSlotDate}}}
Time: {{{openSlotTime}}}
{{#if dentistName}}Dentist: {{{dentistName}}}{{/if}}
{{#if treatmentType}}Original Treatment Type: {{{treatmentType}}}{{/if}}

Here is a JSON string containing data for potential patients. Critically analyze this data. Prioritize patients who:
- Have outstanding or pending treatments.
- Have not visited the clinic recently (e.g., lastVisitDate is older).
- Whose stated preferences or past treatments align with the 'Original Treatment Type' of the open slot.
- Have not been contacted very recently for similar offers (check lastContactDate).

Patient Data:
{{{patientDataJson}}}

For each suitable patient, craft a personalized message. If 'contactEmail' is provided, generate an EMAIL message. Otherwise, generate an SMS message using 'contactPhone'.

The message content should:
- Be polite, professional, and directly address the patient by name.
- Clearly state that an unexpected slot has opened up.
- Mention the specific date ({{openSlotDate}}) and time ({{openSlotTime}}) of the available appointment.
- Offer this slot to the patient.
- Include a clear call to action, instructing them to call the clinic to book or confirm.
- Be concise for SMS messages, while emails can be slightly more detailed but still to the point.

Ensure your output is a JSON object that strictly conforms to the provided AiCalendarSlotFillerOutputSchema. Do not include any other text or formatting.
`,
});

const aiCalendarSlotFillerFlow = ai.defineFlow(
  {
    name: 'aiCalendarSlotFillerFlow',
    inputSchema: AiCalendarSlotFillerInputSchema,
    outputSchema: AiCalendarSlotFillerOutputSchema,
  },
  async (input) => {
    const { output } = await aiCalendarSlotFillerPrompt(input);
    return output!;
  }
);
