import { groq } from "@ai-sdk/groq"
import { convertToModelMessages, createUIMessageStreamResponse, streamText, toUIMessageStream, UIMessage } from "ai"

export async function POST(req: Request) {
    try {
        const { messages }: { messages: UIMessage[] } = await req.json()

        const result = streamText({
            model: groq('qwen/qwen3.8-27b'),
            messages: await convertToModelMessages(messages)
        })

        const stream = toUIMessageStream({ stream: result.stream })
        return createUIMessageStreamResponse({ stream })
    } catch (error) {
        console.error('Error streaming chat completion', error)
        return Response.json(
            { error: 'Failed to stream chat completion : ' + error },
            { status: 500 }
        )
    }
}