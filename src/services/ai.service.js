import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv"
dotenv.config();

 const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});


async function generateCaption(base64ImageFile) {
    const contents = [
        {
            inlineData: {
                mimeType: "image/jpeg",
                data: base64ImageFile,
            },
        },
        { text: "Caption this image." },
    ];

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: contents,
        config:{
            systemInstruction:`
                you are an expert in generating captions for images.
                you generate single caption for the image.
                your caption should be short and concise.
                you use hashtags and emojis in the caption

            `
        }
    });
    return response.text;
}



export default generateCaption;