/** Place a visited lesson first, without duplicates, and keep a compact history. */
export function prependRecentLesson(recent: string[], lessonKey: string, limit = 8): string[] {
  if (recent[0] === lessonKey) return recent;
  return [lessonKey, ...recent.filter((key) => key !== lessonKey)].slice(0, limit);
}