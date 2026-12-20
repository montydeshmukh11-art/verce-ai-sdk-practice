
import { groq } from "@ai-sdk/groq";
import { createUIMessageStreamResponse, generateText, streamText, toUIMessageStream } from "ai";

//Generatetext method basic implementation
export async function POST(req: Request) {

    try {

        const { prompt } = await req.json()
        const { text } = await generateText({
            model: groq('qwen/qwen3.8-27b'),
            prompt: prompt
        })

        return Response.json({ text })
    } catch (error) {
        console.error('Error generating text', error)
        return Response.json(
            { error: 'Failed to generate text' },
            { status: 500 }
        )
    }


}

