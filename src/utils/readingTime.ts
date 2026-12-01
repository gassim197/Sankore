const WORDS_PER_MINUTE = 200;

// Le contenu d'une entrée peut être absent avec le Content Layer d'Astro 5+.
export function readingTime(content: string | undefined = ''): number {
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / WORDS_PER_MINUTE);
}

export function formatReadingTime(minutes: number): string {
  return `${minutes} min de lecture`;
}
