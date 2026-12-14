import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  wrapLanguageModel,
  type UIMessage,
} from "ai";
import { buildSystemPrompt } from "./_knowledge.js";

export const config = { maxDuration: 30 };

const MAX_MESSAGES = 20;
const MAX_MESSAGE_CHARS = 1500;
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 10 * 60 * 1000;

const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

function messageText(message: UIMessage) {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("");
}

function getModel() {
  const googleKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;
  const gemini = googleKey
    ? createGoogleGenerativeAI({ apiKey: googleKey })("gemini-2.5-flash")
    : null;
  const groq = groqKey
    ? createGroq({ apiKey: groqKey })("llama-3.3-70b-versatile")
    : null;

  if (gemini && groq) {
    return wrapLanguageModel({
      model: gemini,
      middleware: {
        wrapStream: async ({ doStream, params }) => {
          try {
            return await doStream();
          } catch (error) {
            console.error("Gemini failed, falling back to Groq:", error);
            return groq.doStream(params);
          }
        },
      },
    });
  }
  return gemini ?? groq;
}

function json(status: number, error: string) {
  return Response.json({ error }, { status });
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return json(429, "Too many messages. Please try again in a few minutes.");
  }

  let messages: UIMessage[];
  try {
    ({ messages } = (await req.json()) as { messages: UIMessage[] });
  } catch {
    return json(400, "Invalid request body.");
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    return json(400, "No messages provided.");
  }
  const recent = messages.slice(-MAX_MESSAGES);
  if (recent.some((m) => messageText(m).length > MAX_MESSAGE_CHARS)) {
    return json(413, `Messages must be under ${MAX_MESSAGE_CHARS} characters.`);
  }

  const model = getModel();
  if (!model) {
    return json(503, "The assistant is not configured yet.");
  }

  const result = streamText({
    model,
    instructions: buildSystemPrompt(),
    messages: await convertToModelMessages(recent),
    maxOutputTokens: 700,
    temperature: 0.4,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
