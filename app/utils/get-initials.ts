/** First letter of a name, skipping Thai vowels written before the consonant: เอก gives อ. */
export function getInitials(name: string): string {
  return name.match(/[ก-ฮ\p{Script=Latin}\d]/u)?.[0].toUpperCase() ?? ''
}
