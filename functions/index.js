import * as functions from 'firebase-functions';
import { VertexAI } from '@google-cloud/vertexai';

export const generateLessonPlan = functions.https.onCall(async (data, context) => {
  console.log('Function called');
  
  const { ageGroup, subject, theme, type, notes } = data;

  let prompt = '';

  if (type === 'daily') {
    prompt = `Create a single-day lesson plan for ${ageGroup} students focused on ${subject} with the theme: "${theme}". 
    Include: learning objectives, materials needed, main activities, assessment method, and connections to Teaching Strategies Gold dimensions.
    Keep it concise and practical for classroom use.`;
  } else if (type === 'weekly') {
    prompt = `Create a 5-day lesson plan for ${ageGroup} students covering ${subject} with the weekly theme: "${theme}".
    Include one day per section (Day 1, Day 2, etc.) with activities, learning objectives, and Teaching Strategies Gold alignment.
    Include STEAM and Reggio Emilia-inspired activities where appropriate. Separate each day clearly with "Day X:" headers.`;
  } else if (type === 'assessment' || type === 'assessment-rewrite') {
    prompt = `You are an experienced early childhood educator. Please rewrite and improve the following observation notes to be more specific, objective, and aligned with Teaching Strategies Gold standards:
    
    "${notes}"
    
    Make the notes more detailed, remove subjective language, and provide specific examples of what you observed. Then provide a brief summary.`;
  } else {
    throw new functions.https.HttpsError(
      'invalid-argument',
      'Invalid request type'
    );
  }

  try {
    console.log('Initializing Vertex AI client');
    
    const vertexAI = new VertexAI({
      project: 'studio-4752580547-6c2ed',
      location: 'us-central1',
    });
    
    const generativeModel = vertexAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
    });
    
    console.log('Calling Vertex AI generateContent');
    
    const response = await generativeModel.generateContent({
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    });
    
    console.log('Response received from Vertex AI');
    
    const text = response.response.candidates[0].content.parts[0].text;
    
    if (!text) {
      throw new Error('No content generated from Vertex AI');
    }
    
    console.log('Content generated successfully, length:', text.length);
    return { success: true, lesson: text };
  } catch (error) {
    console.error('Error:', error?.message || error);
    console.error('Full error:', JSON.stringify(error, null, 2));
    throw new functions.https.HttpsError(
      'internal',
      'Failed to generate content: ' + (error?.message || 'Unknown error')
    );
  }
});

