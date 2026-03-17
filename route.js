
import { openai } from "@/lib/openai";

export async function POST(req){
  const { topic } = await req.json();

  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{role:"user", content:`Write an ebook about ${topic}`}]
  });

  return Response.json({content: res.choices[0].message.content});
}
