import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [googleAI()],
  // Using the more explicit provider/model string to ensure API compatibility
  model: 'googleai/gemini-1.5-flash', 
});
