import {GoogleGenAI} from "@google/genai";
import { json } from "express";

const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

const generateOutline = async (req,res)=>{
    try {
        const { topic, style, numChapters, description} = req.body;

        if(!topic) {
            return res.status(402).json({message: "please provide a topic"});
        }

        const prompt = `You are an expert book outline generator. Create a comprehensive book outline based on the following requirements:

        Topic: "${topic}"
        ${description ? `Description: ${description}` : ""}
        Writing Style: ${style}
        Number of Chapters: ${numChapters || 5}

        Requirements:

        1. Generate exactly ${numChapters || 5} chapters
        2. Each chapter title should be clear, engaging, and follow a logical progression
        3. Each chapter description should be 2-3 sentences explaining what the chapter covers
        4. Ensure chapters build upon each other coherently
        5. Match the "${style}" writing style in your titles and descriptions

        Output Format:

        Return ONLY a valid JSON array with no additional text, markdown, or formatting. Each object must have exactly two keys: "title" and "description".

        Example structure:

        [
        {
            "title": "Chapter 1: Introduction to the Topic",
            "description": "A comprehensive overview introducing the main concepts. Sets the foundation for understanding the subject matter."
        },
        {
            "title": "Chapter 2: Core Principles",
            "description": "Explores the fundamental principles and theories. Provides detailed examples and real-world applications."
        }
        ]
        
        Genarate the outline now`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt
        })

        const text = response.text;

        const startIndex = text.indexOf("[");
        const endIndex = text.indexOf("]");

        if(startIndex == -1 || endIndex == -1){
            console.error("server error during AI outline genaration",text)
            return res.status(500).json({message: "no ai response"})
        }

        const jsonString = text.substring(startIndex,endIndex+1);

        try {
            const outline = JSON.parse(jsonString)
            return res.status(200).json({outline})
        } catch (e) {
            console.log("failed to parse AI response", jsonString);
            return res.status(500).json({message: "failed to generate a valid outline"});
        }
    } catch (error) {
        console.error("error genarating outline",error);
        return res.status(500).json({
            message: "Our AI model is busy. Try later."
        })
    }
}


const genarateChapterContent = async(req,res) =>{
    try {
        const {chapterTitle, chapterDescription, style} = req.body;
        
        if(!chapterTitle){
            return res.status(400).json({message: "please provide a chapter title"});
        }

        const prompt = `You are an expert writer specializing in ${style} content. Write a complete chapter for a book with the following specifications:

        Chapter Title: "${chapterTitle}"
        ${chapterDescription ? `Chapter Description: ${chapterDescription}` : ""}
        Writing Style: ${style}
        
        Target Length: Comprehensive and detailed (aim for 1000-1500 words)

        Requirements:

        1. Write in a ${style.toLowerCase()} tone throughout the chapter
        2. Structure the content with clear sections and smooth transitions
        3. Include relevant examples, explanations, or anecdotes as appropriate for the style
        4. Ensure the content flows logically from introduction to conclusion
        5. Make the content engaging and valuable to readers${chapterDescription ? 
            "6. Cover all points mentioned in the chapter description" : ""}

        Format Guidelines:

        Start with a compelling opening paragraph
        Use clear paragraph breaks for readability
        Include subheadings if appropriate for the content length
        End with a strong conclusion or transition to the next chapter

        Write in markdown formatting

        Begin writing the chapter content now:`;


        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt
        })


        return res.status(200).json({content: response.text});

        //Write in plain text without markdown formatting
        
    } catch (error) {
        console.error("error genarating outline",error);
        return res.status(500).json({
            message: "Our AI model is busy. Try later."
        })
    }
}

export {
    generateOutline,
    genarateChapterContent
}