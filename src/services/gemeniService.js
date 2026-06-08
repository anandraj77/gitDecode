import { GoogleGenAI, Type } from '@google/genai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
// Initialize SDK cleanly
const ai = new GoogleGenAI({ apiKey });

export async function generateProfileAnalysis(profileData, processedStats) {
  if (!apiKey) {
    throw new Error("Missing Gemini API Key validation configuration system.");
  }

  const prompt = `
    You are an expert technical recruiter, engineering manager, and staff engineer. Analyze this GitHub profile data objectively.
    Your tone must be factual, analytical, highly technical, and completely devoid of generic AI filler or enthusiasm ("impressive", "remarkable", "powered by"). 
    Evaluate code patterns solely based on metrics and context provided.

    USER DATA SUMMARY:
    Name: ${profileData.name}
    Bio: ${profileData.bio}
    Public Repos Count: ${profileData.publicReposCount}
    Total Stars Accumulated: ${processedStats.totalStars}
    Total Forks Downstream: ${processedStats.totalForks}
    Primary Language Footprint: ${JSON.stringify(processedStats.languageDistribution)}
    Top Calculated Repositories: ${JSON.stringify(processedStats.topRepositories)}

    Provide an assessment adhering exactly to the following JSON structure configuration:
    {
      "executiveSummary": "A concise paragraph assessing the engineer's core profile footprint without using conversational fluff.",
      "strengths": ["Strength detail 1 based on evidence", "Strength detail 2 based on evidence"],
      "engineeringFocus": {
        "focus": "Frontend | Backend | Full Stack | DevOps | Mobile | Data | AI",
        "reasoning": "Data-backed reasoning explaining this conclusion."
      },
      "experienceLevel": {
        "level": "Beginner | Junior | Mid-Level | Senior",
        "evidence": "Factual evidence based on codebase composition, patterns, and complexity indicators."
      },
      "technologyAnalysis": "Analysis detailing explicit technical tooling ecosystem choice, architectural trends found, and languages.",
      "repositoryInsights": [
        { "name": "repo-name", "reason": "Why this specific code project stands out to an engineering leader metrics-wise." }
      ],
      "recruiterPerspective": [
        "Factual point assessing market viability, communication indicators through README documentation, and specialization depth."
      ],
      "interviewQuestions": [
        "Advanced technical interview question 1 tailored exactly to their repo technology choices",
        "Advanced technical interview question 2 tailored exactly to their repo technology choices"
      ],
      "growthOpportunities": [
        "Explicit technical gap such as missing unit tests, architectural documentation, CI/CD pipelines, or depth variances."
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            executiveSummary: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            engineeringFocus: {
              type: Type.OBJECT,
              properties: {
                focus: { type: Type.STRING },
                reasoning: { type: Type.STRING }
              },
              required: ["focus", "reasoning"]
            },
            experienceLevel: {
              type: Type.OBJECT,
              properties: {
                level: { type: Type.STRING },
                evidence: { type: Type.STRING }
              },
              required: ["level", "evidence"]
            },
            technologyAnalysis: { type: Type.STRING },
            repositoryInsights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  reason: { type: Type.STRING }
                },
                required: ["name", "reason"]
              }
            },
            recruiterPerspective: { type: Type.ARRAY, items: { type: Type.STRING } },
            interviewQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            growthOpportunities: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: [
            "executiveSummary", "strengths", "engineeringFocus", "experienceLevel", 
            "technologyAnalysis", "repositoryInsights", "recruiterPerspective", 
            "interviewQuestions", "growthOpportunities"
          ]
        }
      }
    });

    const cleanText = response.text;
    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Gemini Parsing Engine Failure Event:", error);
    throw new Error("Unable to synthesize evaluation data metrics matrix cleanly.", { cause: error });
  }
}