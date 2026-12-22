'use client'

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { FormEvent, useState } from "react"

// Note : this is just a practice page and backend logics so if the weather is not found its because the api for weather is not given
// If want try to give an api and then you'll get the asked city's weather completely
export default function CompletionPage() {

    const { messages, status, stop, sendMessage, error } = useChat({
        transport: new DefaultChatTransport({
            api: '/api/tools'
        })
    })

    const [input, setInput] = useState('')

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        sendMessage({ text: input })
        setInput('')
    }

    return (
        <div
            className="flex flex-col w-full max-w-lg py-24 mx-auto stretch bg-white h-screen"
        >

            {
                error && (
                    <div
                        className="text-red-400 text-lg"
                    >
                        {error.message}
                    </div>
                )
            }

            {
                messages.map((m) => (
                    <div
                        key={m.id}
                        className="mb-4"
                    >
                        <div
                            className="font-semibold text-black"
                        >
                            {m.role === 'user' ? 'You : ' : 'AI : '}
                        </div>
                        {
                            m.parts.map((parts, index) => {
                                switch (parts.type) {
                                    case 'text': return (
                                        <div
                                            key={`${m.id}-${index}`}
                                            className="whitespace-pre-wrap text-black"
                                        >
                                            {parts.text}
                                        </div>
                                    )

                                    default: return null
                                }
                            })
                        }
                    </div>
                ))
            }

            <form
                className="fixed bottom-0 w-full max-w-lg p-4 bg-zinc-50"
                onSubmit={handleSubmit}
            >
                <div
                    className="flex gap-0.5 "
                >
                    <input
                        type="text"
                        placeholder="How can i help you today"
                        className="flex-1 dark:bg-zinc-800 p-2 border border-zinc-300 dark:border-zinc-400 rounded-2xl"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />

                    {
                        status === 'error' || status === 'ready' ? (
                            <button
                                className="bg-blue-400 p-2 rounded-lg"
                                type="submit"
                            >
                                Send
                            </button>
                        ) : (
                            <button
                                className="bg-red-400 p-2 rounded-lg"
                                onClick={stop}
                                type="button"
                            >
                                Stop
                            </button>
                        )
                    }

                </div>
            </form>
        </div>
    )
}