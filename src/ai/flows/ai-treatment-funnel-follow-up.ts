'use server';
/**
 * @fileOverview A Genkit flow for generating personalized follow-up communications
 *               to dental patients who have received high-value treatment quotes.
 *               It aims to encourage treatment acceptance and improve clinic revenue.
 *
 * - aiTreatmentFunnelFollowUp - A function that handles the generation of follow-up communications.
 * - AiTreatmentFunnelFollowUpInput - The input type for the aiTreatmentFunnelFollowUp function.
 * - AiTreatmentFunnelFollowUpOutput - The return type for the aiTreatmentFunnelFollowUp function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTreatmentFunnelFollowUpInputSchema = z.object({
  patientName: z.string().describe("The patient's full name."),
  treatmentName: z.string().describe("The name of the high-value treatment quoted to the patient."),
  quoteAmount: z.number().describe("The quoted amount for the treatment."),
  clinicName: z.string().describe("The name of the dental clinic."),
  clinicPhoneNumber: z.string().describe("The phone number of the dental clinic for patient inquiries."),
  clinicWebsite: z.string().url().describe("The official website of the dental clinic."),
  lastContactDate: z.string().optional().describe("The date of the last contact with the patient regarding this quote (e.g., 'YYYY-MM-DD')."),
  quoteDate: z.string().optional().describe("The date when the treatment quote was issued (e.g., 'YYYY-MM-DD')."),
  language: z.enum(['es', 'en']).default('es').describe("The language for the follow-up communication. 'es' for Spanish, 'en' for English."),
});
export type AiTreatmentFunnelFollowUpInput = z.infer<typeof AiTreatmentFunnelFollowUpInputSchema>;

const AiTreatmentFunnelFollowUpOutputSchema = z.object({
  followUpCommunication: z.string().describe("The personalized follow-up message for the patient, encouraging them to proceed with the treatment."),
  suggestedChannel: z.enum(['email', 'sms']).describe("The suggested communication channel for this message ('email' or 'sms')."),
  subjectLine: z.string().optional().describe("A compelling subject line, only if the suggestedChannel is 'email' and it is an email."),
});
export type AiTreatmentFunnelFollowUpOutput = z.infer<typeof AiTreatmentFunnelFollowUpOutputSchema>;

export async function aiTreatmentFunnelFollowUp(input: AiTreatmentFunnelFollowUpInput): Promise<AiTreatmentFunnelFollowUpOutput> {
  return aiTreatmentFunnelFollowUpFlow(input);
}

const followUpPrompt = ai.definePrompt({
  name: 'aiTreatmentFunnelFollowUpPrompt',
  input: {schema: AiTreatmentFunnelFollowUpInputSchema},
  output: {schema: AiTreatmentFunnelFollowUpOutputSchema},
  prompt: `You are an AI assistant for a dental clinic, specialized in generating persuasive and empathetic follow-up communications to encourage patients to accept recommended high-value treatments. Your goal is to improve treatment acceptance rates by highlighting benefits and making the next steps clear and easy.

Generate a personalized follow-up message for the patient, considering the details provided. The tone should be professional, caring, and encouraging, not pushy.

Here are the details:
- Patient Name: {{{patientName}}}
- Treatment Name: {{{treatmentName}}}
- Quote Amount: {{{quoteAmount}}}
- Clinic Name: {{{clinicName}}}
- Clinic Phone Number: {{{clinicPhoneNumber}}}
- Clinic Website: {{{clinicWebsite}}}
{{#if lastContactDate}}- Last Contact Date: {{{lastContactDate}}}{{/if}}
{{#if quoteDate}}- Quote Date: {{{quoteDate}}}{{/if}}
- Language: {{{language}}}

Instructions:
1.  Craft a message that gently reminds the patient about the importance and benefits of the "{{{treatmentName}}}" treatment for their oral health and overall well-being.
2.  Mention the quoted amount ({{{quoteAmount}}}) to reconfirm the value.
3.  Include a clear call to action on how to proceed or ask questions, using the clinic's phone number ({{{clinicPhoneNumber}}}) or website ({{{clinicWebsite}}}).
4.  Suggest the most appropriate communication channel (either 'email' or 'sms') based on the message length and content. If it's an email, provide a compelling subject line. If it's an SMS, keep it concise.
5.  Generate the output in the specified language: "{{{language}}}".

Example for Spanish (es):
{
  "followUpCommunication": "Estimado/a {{{patientName}}}:\n\nEsperamos que esté muy bien. Queríamos recordarle sobre el plan de tratamiento de '{{{treatmentName}}}' que le presentamos recientemente, con un valor de {{{quoteAmount}}} euros. Este tratamiento es fundamental para mantener su salud bucal óptima y evitar complicaciones futuras. En Clínica {{{clinicName}}}, nos dedicamos a ofrecerle la mejor atención posible.\n\nSabemos que tomar decisiones importantes lleva tiempo, por eso queremos asegurarnos de que tiene toda la información que necesita. Estamos aquí para resolver cualquier duda que pueda tener.\n\nPor favor, no dude en contactarnos al {{{clinicPhoneNumber}}} o visite nuestro sitio web en {{{clinicWebsite}}} para agendar su cita o discutir sus opciones. Esperamos poder atenderle pronto.\n\nAtentamente,\nEl equipo de Clínica {{{clinicName}}}",
  "suggestedChannel": "email",
  "subjectLine": "Recordatorio Importante: Su Plan de Tratamiento de {{{treatmentName}}} en Clínica {{{clinicName}}}"
}

Example for English (en):
{
  "followUpCommunication": "Dear {{{patientName}}}:\n\nWe hope this message finds you well. We wanted to gently remind you about the '{{{treatmentName}}}' treatment plan we discussed, valued at {{{quoteAmount}}} dollars. This treatment is crucial for maintaining your optimal oral health and preventing future complications. At {{{clinicName}}}, we are dedicated to providing you with the best possible care.\n\nWe understand that important decisions take time, and we want to ensure you have all the information you need. We are here to answer any questions you may have.\n\nPlease feel free to contact us at {{{clinicPhoneNumber}}} or visit our website at {{{clinicWebsite}}} to schedule your appointment or discuss your options. We look forward to hearing from you soon.\n\nSincerely,\nThe team at {{{clinicName}}}",
  "suggestedChannel": "email",
  "subjectLine": "Important Reminder: Your {{{treatmentName}}} Treatment Plan at {{{clinicName}}}"
}

Generate the JSON response matching the output schema.
`,
});

const aiTreatmentFunnelFollowUpFlow = ai.defineFlow(
  {
    name: 'aiTreatmentFunnelFollowUpFlow',
    inputSchema: AiTreatmentFunnelFollowUpInputSchema,
    outputSchema: AiTreatmentFunnelFollowUpOutputSchema,
  },
  async (input) => {
    const {output} = await followUpPrompt(input);
    return output!;
  }
);
