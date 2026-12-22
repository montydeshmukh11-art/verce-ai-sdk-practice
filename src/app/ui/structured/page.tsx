'use client'

import { recipeSchema } from "@/app/api/structured-data/schema"
import { useObject } from "@ai-sdk/react"
import React, { useState } from "react"

export default function StructuredDataPage() {
    const [dishName, setDishName] = useState<string>('')

    const { object, isLoading, submit, stop, error } = useObject({
        api: '/api/structured-data',
        schema: recipeSchema
    })

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault()
        setDishName('')
        const trimmed = dishName.trim()
        if (!trimmed) return
        submit({ dishName: trimmed })
    }

    return (
        <div className="flex flex-col w-full max-w-xl mx-auto pt-12 pb-24 bg-white h-screen">

            {
                error && (
                    <div
                        className="text-red-500 text-xl"
                    >
                        {error.message}
                    </div>
                )
            }

            {
                object?.recipe && (
                    <div
                        className="p-4"
                    >
                        <h1
                            className="text-lg text-black"
                        >
                            The ingredients for the recipe of {object.recipe.name} are :
                        </h1>
                        {
                            object.recipe.ingredients && object.recipe.ingredients.length > 0 && (
                                <div>
                                    {object.recipe.ingredients.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex gap-1 items-center"
                                        >
                                            <h1
                                                className="text-lg text-black"
                                            >
                                                {item?.name}
                                            </h1>
                                            <span
                                                className="text-black"
                                            >-</span>
                                            <h1
                                                className="text-md font-bold text-black"
                                            >
                                                {item?.amount}
                                            </h1>
                                        </div>
                                    ))}
                                </div>
                            )
                        }
                    </div>
                )
            }

            {
                object?.steps && object.steps.length > 0 && (
                    <div>
                        <h1
                            className="list-decimal"
                        >{object.steps.map((step, index) => (
                            <div
                                key={index}
                                className="text-black"
                            >
                                <li
                                    className="list-decimal"
                                > {step}</li>
                            </div>
                        ))}</h1>
                    </div>
                )
            }


            <form
                className="fixed bottom-0 inset-x-0 w-full max-w-xl mx-auto p-4"
                onSubmit={handleSubmit}
            >

                <div className="flex gap-2 w-full">
                    <input
                        type="text"
                        value={dishName}
                        onChange={(e) => setDishName(e.target.value)}
                        placeholder="What can i help you with today?"
                        className="flex-1 min-w-0 rounded-xl dark:bg-zinc-800 p-2 border border-zinc-300"
                    />

                    {
                        isLoading ? (
                            <button
                                className="rounded-xl bg-red-500/70 p-2 shrink-0"
                                type='button'
                                onClick={stop}
                            >
                                Stop
                            </button>
                        ) : (
                            <button
                                type="submit"
                                className="rounded-xl bg-blue-500/70 p-2 shrink-0"
                                disabled={isLoading}
                            >
                                Generate
                            </button>
                        )
                    }

                </div>

            </form>
        </div>
    )
}