'use client'
import { FormEvent } from "react"
import { useCompletion } from "@ai-sdk/react"

export default function StreamPage() {

    const { input, handleInputChange, isLoading, handleSubmit, completion, error } = useCompletion({
        api: '/api/streamText'
    })

    return (
        <div
            className="flex flex-col w-full py-24 mx-auto max-w-lg stretch bg-white h-screen items-center"
        >

            {
                error && (
                    <div
                        className="text-red-500 tex-xl"
                    >
                        {error.message}
                    </div>
                )
            }

            {
                isLoading ? (
                    <div
                        className="font-bold text-xl text-black"
                    >
                        Loading ...
                    </div>
                ) : completion ? (
                    <div
                        className="text-black text-md"
                    >
                        {completion}
                    </div>
                ) : null
            }

            <form
                className="fixed bottom-0 w-full max-w-lg p-4 bg-zinc-50"
                onSubmit={(e) => {
                    e.preventDefault()
                    handleSubmit
                }}
            >
                <div
                    className="flex gap-2 "
                >
                    <input
                        type="text"
                        placeholder="How can i help you today"
                        className="flex-1 dark:bg-zinc-800 p-2 border border-zinc-300 dark:border-zinc-400"
                        value={input}
                        onChange={handleInputChange}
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