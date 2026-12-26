/*
 * initialsOf — the letters an Avatar shows for a name when it has no photo.
 *
 * Why: Avatar shows the initials it is given, and a place that writes the
 * name beside a silent avatar, such as the account button or a table's
 * owner cell, works them out from that name. One rule, here, so the two
 * never disagree.
 * Use: `<Avatar initials={initialsOf(name)} />`. Two words give their first
 * letters; one word gives its first two.
 */
export function initialsOf(name: string): string {
  const [first = '', second] = name.trim().split(/\s+/)
  return (second ? first[0] + second[0] : first.slice(0, 2)).toUpperCase()
}
