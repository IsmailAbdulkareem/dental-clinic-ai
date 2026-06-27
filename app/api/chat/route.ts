import { NextRequest, NextResponse } from "next/server"
import { getGroqChatCompletion } from "@/lib/groq"
import { GROQ_SYSTEM_PROMPT } from "@/lib/constants"
import { isOutOfScope, getOutOfScopeResponse, isSocialGreeting } from "@/lib/guardrails"

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Messages array is required" }, { status: 400 })
    }

    const lastUserMessage = messages.filter((m: { role: string }) => m.role === "user").at(-1)

    if (lastUserMessage) {
      const userText = (lastUserMessage as { content: string }).content

      if (isOutOfScope(userText)) {
        return NextResponse.json({ reply: getOutOfScopeResponse() })
      }
    }

    const reply = await getGroqChatCompletion([
      { role: "system", content: GROQ_SYSTEM_PROMPT },
      ...messages,
    ])

    return NextResponse.json({ reply })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "Failed to get response from AI" }, { status: 500 })
  }
}
