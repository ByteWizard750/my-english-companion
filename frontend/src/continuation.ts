// After placement or a manual jump, stay in that unit before filling earlier gaps.
export function continuation(
  lessons: { id: string }[],
  work: Record<string, { completed: boolean }>,
  latest: string | null,
  start: string,
) {
  if (!latest) return start;
  const unfinished = lessons.filter(({ id }) => !work[id]?.completed);
  const prefix = latest.slice(0, latest.lastIndexOf(".") + 1);
  return (
    unfinished.find(({ id }) => id.startsWith(prefix))?.id ?? unfinished[0]?.id
  );
}
