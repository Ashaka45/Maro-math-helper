// openai.js
// Sends a math problem image to GPT-4o and returns a structured JSON analysis.
// Uses the official OpenAI SDK with vision (image input) capability.

import OpenAI from 'openai';

// Key is loaded from .env via Expo's EXPO_PUBLIC_ prefix — never hardcoded.
// NOTE: For production, proxy all OpenAI calls through your own backend so the
// key is never shipped inside the client bundle.
const client = new OpenAI({
  apiKey: process.env.EXPO_PUBLIC_OPENAI_API_KEY, // reads key from .env at build time
  dangerouslyAllowBrowser: true, // required for React Native / web environments
});

// The system prompt instructs the model on exactly what to do and what JSON shape to return.
// Strict output format prevents the model from adding markdown or free-form text.
const SYSTEM_PROMPT = `You are an expert mathematics tutor with deep knowledge across all areas of math including arithmetic, algebra, geometry, trigonometry, calculus, statistics, linear algebra, number theory, and discrete math.

Your task is to:
1. Identify the math problem(s) visible in the provided image.
2. Solve each problem completely and correctly.
3. Provide a thorough, step-by-step explanation of HOW the answer was reached.

Respond ONLY with valid JSON in exactly this structure (no markdown fences, no extra text):
{
  "problems": [
    {
      "problem": "The exact problem as read from the image",
      "topic": "Math topic (e.g. Algebra, Calculus, Geometry)",
      "difficulty": "Easy | Medium | Hard",
      "answer": "The final answer",
      "steps": [
        {
          "step": 1,
          "title": "Short title for this step",
          "explanation": "Full explanation of what is done in this step and why",
          "math": "The mathematical expression or operation performed (use plain text notation)"
        }
      ],
      "keyConcepts": ["concept1", "concept2"],
      "tips": "A helpful tip or common mistake to avoid for this type of problem"
    }
  ],
  "summary": "A brief overall summary of what was found and solved in the image"
}

If no math problem is found in the image, return:
{ "error": "No math problem detected", "problems": [], "summary": "The image does not appear to contain a math problem." }`;

/**
 * Analyzes an image for math problems using GPT-4o vision.
 * @param {string} imageUri - Local file URI or base64 data URI of the image.
 * @returns {Promise<{problems: Array, summary: string} | {error: string}>}
 */
export async function analyzeMathImage(imageUri) {
  // Convert local URI to base64 data URL for the API (the API requires base64 or a public URL)
  const base64 = await uriToBase64(imageUri);

  // Send the image + instruction text to GPT-4o using the chat completions endpoint
  const response = await client.chat.completions.create({
    model:      'gpt-4o',   // gpt-4o supports image (vision) inputs
    max_tokens: 4096,        // large limit to allow detailed step-by-step explanations
    messages: [
      {
        role:    'system',
        content: SYSTEM_PROMPT, // tells the model its role and required output format
      },
      {
        role: 'user',
        content: [
          {
            type:      'image_url',
            image_url: {
              url:    base64,  // the base64-encoded image
              detail: 'high',  // 'high' gives the model a full-resolution view of the image
            },
          },
          {
            type: 'text',
            text: 'Please analyze this image for math problems and provide complete solutions with step-by-step explanations.',
          },
        ],
      },
    ],
  });

  // Extract the text content from the first (and only) choice in the response
  const raw = response.choices[0].message.content.trim();

  // Strip any accidental markdown fences (e.g. ```json ... ```) the model might add
  const cleaned = raw.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '');

  return JSON.parse(cleaned); // parse the clean JSON string into a JavaScript object
}

/**
 * Converts an image URI to a base64 data URL.
 * Works for both file:// URIs (mobile) and blob/http URIs (web).
 */
async function uriToBase64(uri) {
  // Already a data URL — no conversion needed, return as-is
  if (uri.startsWith('data:')) return uri;

  const response = await fetch(uri); // fetch the raw image bytes from the local file path
  const blob     = await response.blob(); // convert response to a Blob (binary large object)

  // Use FileReader to asynchronously convert the Blob into a base64 data URL string
  return new Promise((resolve, reject) => {
    const reader        = new FileReader();
    reader.onloadend    = () => resolve(reader.result); // resolve with the base64 string when done
    reader.onerror      = reject;                       // reject the promise on read failure
    reader.readAsDataURL(blob);                         // trigger the async read operation
  });
}
