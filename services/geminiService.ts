import { GoogleGenAI } from "@google/genai";
import { FundraiserIdea } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFundraiserStory = async (idea: FundraiserIdea): Promise<string> => {
  try {
    const prompt = `
      You are an expert copywriter for crowdfunding campaigns.
      Write a compelling, emotional, and persuasive fundraiser description (about 150-200 words) based on the following details:
      
      Campaign Title: ${idea.title}
      Beneficiary: ${idea.beneficiary}
      Goal Amount: ${idea.goal}
      Key Details: ${idea.details}

      Structure the response with a catchy opening hook, the background story, why the funds are needed, and a strong call to action.
      Do not include markdown formatting like **bold** or # headers, just plain text paragraphs.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate story. Please try again.";
  } catch (error) {
    console.error("Error generating story:", error);
    return "An error occurred while connecting to the AI assistant. Please try again later.";
  }
};
