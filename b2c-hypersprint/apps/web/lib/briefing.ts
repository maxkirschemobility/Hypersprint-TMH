// Im Deployment liegt /api hinter derselben CloudFront-Domain (leer = gleiche Origin).
const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

export interface Briefing {
  text: string;
  quelle: 'llm' | 'vorlage';
}

/** Holt das Installateur-Briefing; bei jedem Fehler null (Kasten wird dann ausgeblendet). */
export async function holeBriefing(passport: Record<string, unknown>, fetcher: typeof fetch = fetch): Promise<Briefing | null> {
  try {
    const res = await fetcher(`${API_BASE}/api/briefing`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ passport }),
    });
    if (!res.ok) return null;
    return (await res.json()) as Briefing;
  } catch {
    return null;
  }
}
