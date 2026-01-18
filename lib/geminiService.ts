const GEMINI_API_KEY = 'AIzaSyCN-jzvL2y1PMVajKRtNLljaE04F0e0Cb0';

export interface GenerateLessonRequest {
  ageGroup?: string;
  subject?: string;
  theme?: string;
  type: 'daily' | 'weekly' | 'assessment' | 'assessment-rewrite' | 'rewrite';
  notes?: string;
}

export interface GenerateLessonResponse {
  success: boolean;
  lesson?: string;
  summary?: string;
  rewritten?: string;
}

export async function callGenerateLessonPlan(data: GenerateLessonRequest): Promise<GenerateLessonResponse> {
  try {
    console.log('Calling Gemini API directly from browser');
    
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
      throw new Error('Invalid request type');
    }

    console.log('Calling generateContent');
    
    // Use the correct v1beta endpoint with available model
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('API Error:', errorData);
      throw new Error(`API Error: ${errorData?.error?.message || 'Unknown error'}`);
    }

    const result = await response.json();
    const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
      throw new Error('No content generated from API');
    }
    
    console.log('Content generated successfully');
    return { success: true, lesson: text };
  } catch (error: any) {
    console.error('Error calling Gemini API:', error);
    throw new Error(error.message || 'Failed to generate content');
  }
}
