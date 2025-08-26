import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { BrandingResponse, AnalysisResponse, VideoIdeasResponse } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const generationConfig = {
    responseMimeType: "application/json",
};

export const generateChannelBranding = async (niche: string): Promise<BrandingResponse> => {
    const prompt = `Based on the YouTube niche "${niche}", generate 5 creative and brandable channel names. Also, create a detailed DALL-E prompt for a minimalist, tech-themed logo. The logo should incorporate a calendar or weekly theme. Finally, create a versatile prompt for generating a consistent YouTube thumbnail style. The style should be minimalist, using bold, high-contrast fonts and tech imagery.`;
    
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                ...generationConfig,
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        names: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "A list of 5 creative channel names."
                        },
                        logoPrompt: {
                            type: Type.STRING,
                            description: "A detailed prompt for generating a logo using an AI image generator like DALL-E."
                        },
                        thumbnailStylePrompt: {
                            type: Type.STRING,
                            description: "A detailed prompt for an AI image generator to create a consistent YouTube thumbnail style."
                        }
                    }
                }
            }
        });
        
        const data = JSON.parse(response.text);
        if (!data.names || !data.logoPrompt || !data.thumbnailStylePrompt) {
            throw new Error("AI response is missing required fields. Please try again.");
        }
        return data as BrandingResponse;

    } catch (error) {
        console.error("Error in generateChannelBranding:", error);
        if (error instanceof SyntaxError) {
             throw new Error("Failed to parse AI response. The model may have returned an invalid format.");
        }
        throw new Error(`Failed to generate branding ideas. The AI service returned an error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
};

export const analyzeCompetitorTitles = async (titles: string): Promise<AnalysisResponse> => {
    const prompt = `Analyze the following list of YouTube video titles from a competitor. Extract the most common and effective title templates and identify the top-performing invention categories.

Titles:
${titles}`;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                ...generationConfig,
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        titleTemplates: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "A list of 3-5 common title templates found in the provided titles (e.g., 'Top X Inventions You Need To See')."
                        },
                        inventionCategories: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "A list of 3-5 high-performing categories of gadgets or inventions mentioned."
                        }
                    }
                }
            }
        });
        const data = JSON.parse(response.text);
        if (!data.titleTemplates || !data.inventionCategories) {
            throw new Error("AI response is missing required fields. Please try again.");
        }
        return data as AnalysisResponse;
    } catch (error) {
        console.error("Error in analyzeCompetitorTitles:", error);
        if (error instanceof SyntaxError) {
             throw new Error("Failed to parse AI response. The model may have returned an invalid format.");
        }
        throw new Error(`Failed to analyze competitor titles. The AI service returned an error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
};


export const generateVideoIdeas = async (analysis: AnalysisResponse): Promise<VideoIdeasResponse> => {
    const prompt = `Based on the following analysis of a competitor's channel, generate a list of 15 new, viral, and evergreen video title ideas. Use the provided title templates and invention categories to create compelling and clickable titles.

Title Templates: ${analysis.titleTemplates.join(', ')}
Invention Categories: ${analysis.inventionCategories.join(', ')}

Generate 15 unique video titles.`;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                ...generationConfig,
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        videoIdeas: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "A list of 15 new video title ideas."
                        }
                    }
                }
            }
        });
        const data = JSON.parse(response.text);
        if (!data.videoIdeas) {
            throw new Error("AI response is missing the 'videoIdeas' field. Please try again.");
        }
        return data as VideoIdeasResponse;
    } catch (error) {
        console.error("Error in generateVideoIdeas:", error);
         if (error instanceof SyntaxError) {
             throw new Error("Failed to parse AI response. The model may have returned an invalid format.");
        }
        throw new Error(`Failed to generate video ideas. The AI service returned an error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
};