import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [googleAI()],
  // Using the standardized model name to avoid 404 errors
  model: 'gemini-1.5-flash', 
});
