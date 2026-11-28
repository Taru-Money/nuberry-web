// Optional article covers, one per topic (docs/redesign/assets/prompts/04 to 10).
// A file named cover-<topic>.jpg in src/assets/redesign/covers/ is used for every
// article with that topic; without it the card and the article head are text only.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/redesign/covers/*.{jpg,jpeg,png,webp}', { eager: true })
const slug = (topic: string) => topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const coverFor = (topic?: string) => {
  if (!topic) return undefined
  const key = `cover-${slug(topic)}.`
  return Object.entries(files).find(([path]) => path.includes(key))?.[1].default
}
