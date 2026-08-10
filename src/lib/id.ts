let counter = 0;

export function generateId(prefix = "id"): string {
  counter += 1;
  const random = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${random}${counter}`;
}
