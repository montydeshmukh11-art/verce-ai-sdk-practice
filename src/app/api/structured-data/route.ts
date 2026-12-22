import { groq } from "@ai-sdk/groq";
import { createTextStreamResponse, Output, streamObject, streamText, toTextStream } from "ai";
import { recipeSchema } from "./schema";

export async function POST(req: Request) {

    try {

        const { dishName } = await req.json()

        // const result = streamObject({
        //     model: groq('qwen/qwen3.8-27b'),
        //     schema: recipeSchema,
        //     prompt: `Generate a recipe for ${dishName}`
        // })

        // return result.toTextStreamResponse() 
        // the above method is depricated for streamObject

        const result = streamText({
            model: groq('qwen/qwen3.8-27b'),
            prompt: `Generate a recipe for ${dishName}`,
            output: Output.object({ schema: recipeSchema })
        })

        const stream = toTextStream({ stream: result.stream })

        return createTextStreamResponse({ stream })

    } catch (error) {
        console.error('Failed to give response')
        return Response.json(
            { error: 'Failed to stream the object : ' + error },
            { status: 500 }
        )
    }
}