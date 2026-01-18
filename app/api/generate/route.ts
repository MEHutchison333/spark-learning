import { NextResponse } from "next/server";

const GEMINI_API_KEY = 'AIzaSyCN-jzvL2y1PMVajKRtNLljaE04F0e0Cb0';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { ageGroup, subject, theme, type, notes } = body;

    let prompt = '';

    if (type === 'daily') {
      prompt = `GENERATE ONLY VALID JSON. NO MARKDOWN. NO TEXT. ONLY JSON.

Return this EXACT JSON structure for a single-day lesson for ${ageGroup} students, ${subject} focus, theme "${theme}":

{
  "title": "Daily Lesson Plan",
  "theme": "${theme}",
  "subject": "${subject}",
  "ageGroup": "${ageGroup}",
  "disclaimer": "*Every lesson plan incorporates the values, culture, and ethnicities of families being served.",
  "learningObjective": "Students will develop ${subject} skills through hands-on, engaging activities aligned with Teaching Strategies Gold standards.",
  "curriculumAlignment": [
    {"title": "NAEYC", "description": "Aligns with developmentally appropriate practices for ${ageGroup} with focus on ${subject} learning through play-based exploration.", "color": "blue"},
    {"title": "Frogstreet", "description": "Supports Frogstreet curriculum framework for ${subject} development with interactive, child-centered activities.", "color": "green"},
    {"title": "Creative Curriculum", "description": "Incorporates Creative Curriculum principles with focus on ${subject} through hands-on exploration and discovery.", "color": "purple"},
    {"title": "ABC Mouse", "description": "Aligns with ABC Mouse digital learning for ${subject} with interactive and engaging activities for ${ageGroup}.", "color": "amber"}
  ],
  "activities": [
    {
      "title": "Greeting Circle Activity",
      "duration": "10-15 minutes",
      "description": "Welcome children and introduce the day's theme and ${subject} focus through an engaging group activity.",
      "materials": ["Chart paper", "Markers"],
      "tsgObjectives": ["Objective 1", "Objective 17"]
    },
    {
      "title": "Main Learning Activity",
      "duration": "20-25 minutes",
      "description": "Lead the primary hands-on learning activity focused on ${subject}. Children explore, experiment, and discover key concepts.",
      "materials": ["Various materials related to theme", "Manipulatives"],
      "tsgObjectives": ["Objective 11", "Objective 20"]
    },
    {
      "title": "Practice Activity",
      "duration": "15-20 minutes",
      "description": "Provide opportunities for children to practice and reinforce learning through play-based or structured practice.",
      "materials": ["Materials for practice activity"],
      "tsgObjectives": ["Objective 15", "Objective 21"]
    },
    {
      "title": "Assessment & Reflection",
      "duration": "5-10 minutes",
      "description": "Observe children's learning, ask open-ended questions, and facilitate reflection about new skills and understanding.",
      "materials": ["Observation notes or checklist"],
      "tsgObjectives": ["Objective 16", "Objective 17"]
    },
    {
      "title": "Closing Circle",
      "duration": "5-10 minutes",
      "description": "Gather to celebrate learning, review key concepts, and preview connections to home learning.",
      "materials": ["Chart of the day's learning"],
      "tsgObjectives": ["Objective 17", "Objective 1"]
    }
  ],
  "materialsNeeded": [
    "Chart paper and markers",
    "Picture cards related to theme",
    "Manipulatives for hands-on learning",
    "Books or visual supports",
    "Art supplies",
    "Items for sensory exploration",
    "Observation notes/checklist"
  ],
  "assessmentMethod": "Observe children during activities. Note engagement, vocabulary use, skills demonstrated, and areas for growth. Use questioning to check understanding.",
  "familyConnection": "Send home a note describing today's activities and learning. Suggest one simple activity families can do at home to extend learning about ${subject}."
}

CRITICAL REQUIREMENTS:
- Return ONLY this JSON structure
- NO MARKDOWN
- NO EXPLANATIONS  
- NO ADDITIONAL TEXT
- Valid JSON format only
- Replace ${theme} and ${subject} with actual values`;
    } else if (type === 'weekly') {
      prompt = `GENERATE ONLY VALID JSON. NO MARKDOWN. NO TEXT. ONLY JSON.

Return this EXACT JSON structure for ${ageGroup} students, ${subject} focus, theme "${theme}":

{
  "title": "Weekly Lesson Plan",
  "theme": "${theme}",
  "subject": "${subject}",
  "ageGroup": "${ageGroup}",
  "disclaimer": "*Every lesson plan incorporates the values, culture, and ethnicities of families being served.",
  "curriculumAlignment": [
    {"title": "NAEYC", "description": "Aligns with developmentally appropriate practices for ${ageGroup} learners focusing on ${subject}.", "color": "blue"},
    {"title": "Frogstreet", "description": "Supports Frogstreet curriculum standards for ${subject} development in ${ageGroup}.", "color": "green"},
    {"title": "Creative Curriculum", "description": "Incorporates Creative Curriculum framework with focus on ${subject} learning for ${ageGroup}.", "color": "purple"},
    {"title": "ABC Mouse", "description": "Aligns with ABC Mouse digital learning activities for ${subject} in ${ageGroup}.", "color": "amber"}
  ],
  "activities": [
    {"area": "Greeting Circle", "monday": {"title": "Letter Recognition Song", "description": "Sing alphabet song and point to letter cards.", "tsgObjectives": ["Objective 15", "Objective 20"]}, "tuesday": {"title": "Letter Sound Match", "description": "Match letters with pictures that start with that sound.", "tsgObjectives": ["Objective 15", "Objective 21"]}, "wednesday": {"title": "My Name Letters", "description": "Find letters in own name from large set.", "tsgObjectives": ["Objective 19", "Objective 20"]}, "thursday": {"title": "Letter Hunt", "description": "Search classroom for specific letter cards.", "tsgObjectives": ["Objective 15", "Objective 22"]}, "friday": {"title": "Letter Review Circle", "description": "Review letters learned this week with thumbs up game.", "tsgObjectives": ["Objective 15", "Objective 16"]}},
    {"area": "Morning Message", "monday": {"title": "Write Letter A", "description": "Teacher models writing A, children trace in air.", "tsgObjectives": ["Objective 19", "Objective 20"]}, "tuesday": {"title": "Write Letter B", "description": "Teacher models writing B, children trace in sand.", "tsgObjectives": ["Objective 19", "Objective 21"]}, "wednesday": {"title": "Write Letter C", "description": "Teacher models writing C, children write on board.", "tsgObjectives": ["Objective 19", "Objective 22"]}, "thursday": {"title": "Write Letters D and E", "description": "Teacher models both, children trace patterns.", "tsgObjectives": ["Objective 19", "Objective 20"]}, "friday": {"title": "Letter Writing Review", "description": "Children write favorite letters from week.", "tsgObjectives": ["Objective 19", "Objective 23"]}},
    {"area": "Literacy", "monday": {"title": "Big Book Letter Hunt", "description": "Read big book, find and circle target letter A.", "tsgObjectives": ["Objective 15", "Objective 20"]}, "tuesday": {"title": "Letter Sorting", "description": "Sort letter cards into groups: vowels and consonants.", "tsgObjectives": ["Objective 21", "Objective 22"]}, "wednesday": {"title": "Alphabet Book Reading", "description": "Read alphabet picture book, discuss letters and words.", "tsgObjectives": ["Objective 15", "Objective 18"]}, "thursday": {"title": "Word Building", "description": "Use letter cards to build simple CVC words.", "tsgObjectives": ["Objective 19", "Objective 20"]}, "friday": {"title": "Letter Story", "description": "Create story using letter cards as characters.", "tsgObjectives": ["Objective 16", "Objective 17"]}},
    {"area": "Math", "monday": {"title": "Count Letter Cards", "description": "Count sets of letter cards (1-5).", "tsgObjectives": ["Objective 20", "Objective 21"]}, "tuesday": {"title": "More/Less Letters", "description": "Compare letter card groups using more/less.", "tsgObjectives": ["Objective 21", "Objective 23"]}, "wednesday": {"title": "Pattern with Letters", "description": "Create patterns: A-B-A-B with letter cards.", "tsgObjectives": ["Objective 24", "Objective 25"]}, "thursday": {"title": "Number and Letter Match", "description": "Match numeral 1-5 with letter sets of that quantity.", "tsgObjectives": ["Objective 20", "Objective 21"]}, "friday": {"title": "Alphabet Number Line", "description": "Place letters 1-26 on number line by position.", "tsgObjectives": ["Objective 20", "Objective 23"]}},
    {"area": "STEAM Reggio", "monday": {"title": "Letter Collage", "description": "Tear magazine letters and create collage with 5 different letters.", "tsgObjectives": ["Objective 8", "Objective 20"]}, "tuesday": {"title": "Sensory Letter Bins", "description": "Explore letters in sand/rice bins, trace with fingers.", "tsgObjectives": ["Objective 11", "Objective 19"]}, "wednesday": {"title": "3D Letter Building", "description": "Build letters A-E with blocks, straws, or clay.", "tsgObjectives": ["Objective 30", "Objective 22"]}, "thursday": {"title": "Letter Painting", "description": "Paint giant letters with watercolor and add decorations.", "tsgObjectives": ["Objective 8", "Objective 19"]}, "friday": {"title": "Letter Nature Art", "description": "Create letters from natural materials: sticks, leaves, stones.", "tsgObjectives": ["Objective 8", "Objective 11"]}},
    {"area": "Moving & Learning", "monday": {"title": "Letter Walk", "description": "Walk while saying letters A-F, stop and pose like letter shape.", "tsgObjectives": ["Objective 39", "Objective 40"]}, "tuesday": {"title": "Letter Dance", "description": "Move body to form letter shapes, freeze when music stops.", "tsgObjectives": ["Objective 32", "Objective 39"]}, "wednesday": {"title": "Letter Hopscotch", "description": "Hop on floor letters in ABC sequence.", "tsgObjectives": ["Objective 39", "Objective 40"]}, "thursday": {"title": "Letter Freeze Tag", "description": "Call out letters, children form that shape and freeze.", "tsgObjectives": ["Objective 39", "Objective 15"]}, "friday": {"title": "Alphabet Parade", "description": "March while chanting alphabet, stretch arms in letter shapes.", "tsgObjectives": ["Objective 39", "Objective 40"]}},
    {"area": "Closing Circle", "monday": {"title": "Letter Sound Game", "description": "Teacher says sound, children guess letter and show card.", "tsgObjectives": ["Objective 15", "Objective 20"]}, "tuesday": {"title": "Letter of the Day Vote", "description": "Children vote for favorite letter learned.", "tsgObjectives": ["Objective 15", "Objective 1"]}, "wednesday": {"title": "Letter Song", "description": "Sing alphabet song with hand motions.", "tsgObjectives": ["Objective 32", "Objective 15"]}, "thursday": {"title": "Letter Reflection", "description": "Children share one letter they can write or recognize.", "tsgObjectives": ["Objective 16", "Objective 19"]}, "friday": {"title": "Alphabet Celebration", "description": "Sing alphabet song and cheer for learning letters.", "tsgObjectives": ["Objective 15", "Objective 1"]}}
  ],
  "materialsNeeded": [
    "Letter cards (A-Z)",
    "Picture cards for letter sounds",
    "Alphabet books",
    "Magnetic letters",
    "Sand or rice for sensory bin",
    "Building materials (blocks, straws, clay)",
    "Watercolor paints",
    "Natural materials (leaves, sticks, stones)",
    "Floor letters or letter hopscotch board",
    "Chart paper and markers"
  ],
  "familyConnections": [
    "Send home letter cards for daily practice",
    "Encourage children to find letters at home and in community",
    "Suggest singing alphabet song together during car rides",
    "Ask families to share their child's name in writing",
    "Invite families to send photos of letters found in nature"
  ]
}

CRITICAL REQUIREMENTS:
- Return ONLY this JSON structure
- NO MARKDOWN
- NO EXPLANATIONS  
- NO ADDITIONAL TEXT
- Valid JSON format only`;
    } else if (type === 'assessment' || type === 'assessment-rewrite') {
      prompt = `You are an early childhood education professional. Rewrite ONLY for clarity, professional language, and factual accuracy.

DO NOT:
- Add narrative scenarios or embellished stories
- Create fictional observations
- Add assumptions or interpretations
- Include made-up details

DO:
- Improve sentence structure and clarity
- Use professional terminology
- Maintain factual accuracy
- Keep only observable behaviors
- Use objective language (remove subjective words like "beautiful," "amazing," etc.)

Original observation notes:
"${notes}"

Rewrite these notes ONLY for clarity and professionalism. Keep them brief and factual. Do not expand or embellish.`;
    } else if (type === 'rewrite') {
      prompt = `You are an early childhood education professional. Rewrite ONLY for clarity, professional language, and factual accuracy.

DO NOT:
- Add narrative scenarios or embellished stories
- Create fictional observations
- Add assumptions or interpretations
- Include made-up details
- Expand beyond what was originally stated

DO:
- Improve sentence structure and clarity
- Use professional terminology
- Maintain factual accuracy
- Keep only observable behaviors
- Use objective language (remove subjective words like "beautiful," "amazing," etc.)

Original observation notes:
"${notes}"

Rewrite these notes ONLY for clarity and professionalism. Keep them brief and factual. Do not expand or embellish.`;
    } else {
      throw new Error('Invalid request type');
    }

    console.log('Calling Gemini API from server');
    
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
      console.error('Gemini API Error:', errorData);
      throw new Error(`Gemini API Error: ${errorData?.error?.message || 'Unknown error'}`);
    }

    const result = await response.json();
    const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
      throw new Error('No content generated from API');
    }
    
    console.log('Content generated successfully from Gemini API');
    
    let responseData: Record<string, unknown> = {};
    if (type === 'assessment' || type === 'assessment-rewrite') {
      responseData = { lesson: text };
    } else if (type === 'rewrite') {
      responseData = { rewritten: text };
    } else if (type === 'daily' || type === 'weekly') {
      // Parse JSON response for daily/weekly lesson plans
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const lessonData = JSON.parse(jsonMatch[0]);
          console.log('Parsed lesson data:', lessonData);
          responseData = { lesson: lessonData };
        } else {
          console.error('No JSON found in response. Raw text:', text.substring(0, 500));
          throw new Error('No JSON found in response');
        }
      } catch (parseError) {
        console.error('Failed to parse JSON response:', parseError);
        console.error('Raw API response:', text.substring(0, 1000));
        throw new Error('Failed to parse lesson plan format');
      }
    } else {
      responseData = { lesson: text };
    }

    return NextResponse.json(responseData);
  } catch (err: unknown) {
    const error = err as Error;
    console.error("API generate error:", error?.message || err);
    return NextResponse.json(
      { error: error?.message || "Failed to generate content" },
      { status: 500 }
    );
  }
}
