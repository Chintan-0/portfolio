import { intents, fallbacks } from "@/data/companion";

/**
 * Orbit's brain: keyword-intent matching with session memory.
 * Returns the reply plus the matched topic id (for memory).
 */
export function think(
  input: string,
  visitedTopics: string[]
): { reply: string; topic: string | null } {
  const text = input.toLowerCase().trim();

  for (const intent of intents) {
    if (intent.patterns.some((p) => text.includes(p))) {
      let reply =
        intent.responses[Math.floor(Math.random() * intent.responses.length)];
      // Session memory: acknowledge repeat topics
      if (visitedTopics.includes(intent.id)) {
        reply = `Back to this topic? I like the enthusiasm. 😄\n\n${reply}`;
      }
      return { reply, topic: intent.id };
    }
  }

  return {
    reply: fallbacks[Math.floor(Math.random() * fallbacks.length)],
    topic: null,
  };
}
