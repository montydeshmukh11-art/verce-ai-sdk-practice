'use client'

import React, { useState } from "react"

export default function CompletionPage() {

    const [prompt, setPrompt] = useState<string>('')//user I/P

    const [aiResponse, setAiResponse] = useState<string>('')//Response from AI

    const [isLoading, setIsLoading] = useState<boolean>(false)//Loader

    const [error, setError] = useState<string | null>(null)

    const aiChat = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)
        setPrompt('')
        try {
            const res = await fetch('/api/ai-chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt })
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || 'Something went wrong')
            }

            setAiResponse(data.text)
        } catch (error: any) {
            console.log('Error : ', error.message)
            setError(error instanceof Error ? error.message : 'Something went wrong')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div
            className="flex flex-col w-full max-w-lg py-24 mx-auto stretch bg-white h-screen"
        >

            {
                error && <div
                    className="text-red-500 mb-4"
                >
                    {error}
                </div>
            }

            {
                isLoading ? (
                    <div
                        className="text-xl font-bold text-gray-500/90"
                    >
                        Loading
                    </div>
                ) : aiResponse ? (
                    <div
                        className="text-black"
                    >
                        {aiResponse}
                    </div>
                ) : null
            }
            <form
                className="fixed bottom-0 w-full max-w-lg p-4 bg-zinc-50"
                onSubmit={aiChat}
            >
                <div
                    className="flex gap-2 "
                >
                    <input
                        type="text"
                        placeholder="How can i help you today"
                        className="flex-1 dark:bg-zinc-800 p-2 border border-zinc-300 dark:border-zinc-400"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        disabled={isLoading}
                    >
                        Send
                    </button>
                </div>
            </form>
        </div>
    )
}