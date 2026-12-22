import { groq } from "@ai-sdk/groq";
import { convertToModelMessages, createUIMessageStreamResponse, InferUITools, stepCountIs, streamText, tool, toUIMessageStream, UIDataTypes, UIMessage } from "ai";
import z from "zod";

const weatherSchema = z.object({
    location: z.string().describe('The location to get the weather for')
})

const tools = {
    getWeather: tool({
        description: 'TO get the weather of any location mentioned by the user',
        inputSchema: weatherSchema,

        // The function can be defined here but just want to show dummy data for practice
        execute: async ({ location }) => {
            const query = location?.toLocaleLowerCase()
            if (query === 'goutham') {
                return '70F and Cloudy'
            } else if (query === 'metropolis') {
                return '80F and sunny'
            } else {
                return 'Unknown'
            }
        },
    })
}

export type ChatTools = InferUITools<typeof tools>

export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>


export async function POST(req: Request) {

    const { messages }: { messages: ChatMessage[] } = await req.json()

    const result = streamText({
        model: groq('qwen/qwen3.8-27b'),
        messages: await convertToModelMessages(messages),
        tools,
        stopWhen: stepCountIs(5)
    })

    const stream = toUIMessageStream({ stream: result.stream })

    return createUIMessageStreamResponse({ stream })
}

