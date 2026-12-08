/* Every picture in src/assets/img, by file name: IMG.wo_dash is wo_dash.webp. */
const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default" });

export const IMG: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop()!.replace(".webp", ""), url])
);
