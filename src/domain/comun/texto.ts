/** «a, b o c»: una sola opción entre varias (comunas, tamaños). */
export function unirConO(items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} o ${items[items.length - 1]}`;
}
