import Groq from "groq-sdk"

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })
const model = process.env.GROQ_MODEL || "openai/gpt-oss-20b"

export async function getGroqChatCompletion(messages: { role: "user" | "assistant" | "system"; content: string }[]) {
  const completion = await groq.chat.completions.create({
    model,
    messages: messages as Groq.Chat.ChatCompletionMessageParam[],
    max_tokens: 512,
    temperature: 0.7,
  })

  return completion.choices[0]?.message?.content || ""
}
