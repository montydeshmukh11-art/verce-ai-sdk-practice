import {
    streamText,
    toUIMessageStream,
    createUIMessageStreamResponse
} from "ai"

import { groq } from "@ai-sdk/groq"

// Stream method gives response as AI streams the answer (meaning it gives live response without the delay to generate complete answer like generateText method)
export async function POST(req: Request) {
    try {

        const { prompt } = await req.json()

        const result = streamText({
            model: groq('qwen/qwen3.8-27b'),
            prompt
        })
        // To check how much token is used for input,output and total

        result.usage.then((usage) => {
            console.log(
                usage.inputTokens,
                usage.outputTokens,
                usage.totalTokens
            )
        })

        // return result.toUIMessageStreamResponse() This method is depricated
        // latest way of returning message stream response

        const stream = toUIMessageStream({ stream: result.stream })
        return createUIMessageStreamResponse({ stream })

    } catch (error) {
        console.error('Error streaming text', error)
        return Response.json(
            { error: 'Failed to stream text' },
            { status: 500 }
        )
    }
}