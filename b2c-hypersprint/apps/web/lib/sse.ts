export interface SseEvent {
  event: string;
  data: unknown;
}

/** Zerlegt einen SSE-Textpuffer in vollständige Events; unvollständiger Rest wird zurückgegeben. */
export function parseSse(buffer: string): { events: SseEvent[]; rest: string } {
  const blocks = buffer.split('\n\n');
  const rest = blocks.pop() ?? '';
  const events = blocks
    .filter((b) => b.trim())
    .map((block) => {
      const fields = Object.fromEntries(
        block.split('\n').map((line) => {
          const i = line.indexOf(': ');
          return [line.slice(0, i), line.slice(i + 2)];
        }),
      );
      return { event: fields.event as string, data: JSON.parse(fields.data) as unknown };
    });
  return { events, rest };
}
