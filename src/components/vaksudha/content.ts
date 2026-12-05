export const courseLanguages = [
  { name: "German", country: "Germany" },
  { name: "Spanish", country: "Spain" },
  { name: "Korean", country: "South Korea" },
  { name: "English", country: "United Kingdom" },
  { name: "Japanese", country: "Japan" },
] as const;

export type CourseLanguage = (typeof courseLanguages)[number]["name"];

export function getAdjacentLanguage(current: string, direction: -1 | 1): CourseLanguage {
  const currentIndex = courseLanguages.findIndex((language) => language.name === current);
  const startIndex = currentIndex < 0 ? 0 : currentIndex;
  const nextIndex = (startIndex + direction + courseLanguages.length) % courseLanguages.length;
  return courseLanguages[nextIndex]?.name ?? courseLanguages[0].name;
}