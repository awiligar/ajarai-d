export type DateInput = Date | string | number

const DEFAULT_LOCALE = 'en'

/** Safely convert input to a valid Date, or null. */
export const toDate = (input: DateInput | null | undefined): Date | null => {
  if (input == null) return null
  const d = input instanceof Date ? input : new Date(input)
  return Number.isNaN(d.getTime()) ? null : d
}

/** Value for <time datetime="...">. Machine-readable ISO 8601 (UTC). */
export const toDatetimeAttr = (input: DateInput | null | undefined): string | undefined => {
  return toDate(input)?.toISOString()
}

/** Human-readable absolute date, e.g. "Dec 7, 2026". */
export const formatDate = (input: DateInput | null | undefined, options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }, locale: string = DEFAULT_LOCALE): string => {
  const d = toDate(input)
  return d ? new Intl.DateTimeFormat(locale, options).format(d) : ''
}

/** Absolute date with time, e.g. "Dec 7, 2026, 3:45 PM". Good for title="" tooltips. */
export const formatDateTime = (input: DateInput | null | undefined, locale: string = DEFAULT_LOCALE): string => {
  return formatDate(input, { dateStyle: 'medium', timeStyle: 'short' }, locale)
}

export interface RelativeOptions {
  locale?: string
  /** Reference time (ms). Pass a reactive value to make it live. */
  now?: number
  /** Show "today" instead of "3 hours ago" for same-day dates. */
  todayAsLabel?: boolean
  /** Beyond this many days, fall back to an absolute date. Default: 30. */
  maxRelativeDays?: number
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
const DAY = 86_400_000

/**
 * "now", "5 minutes ago", "in 2 hours", "today", "yesterday",
 * "3 days ago", "last week", then absolute date.
 */
export const formatRelative = (
  input: DateInput | null | undefined,
  {
    locale = DEFAULT_LOCALE,
    now = Date.now(),
    todayAsLabel = false,
    maxRelativeDays = 30
  }: RelativeOptions = {}
): string => {
  const date = toDate(input)
  if (!date) return ''
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  const diffMs = date.getTime() - now
  const absMs = Math.abs(diffMs)
  // Calendar-day difference (so 23:50 yesterday is "yesterday", not "today")
  const dayDiff = Math.round((startOfDay(date) - startOfDay(new Date(now))) / DAY)
  if (absMs < 60_000) return rtf.format(0, 'second') // "now"  
  if (dayDiff === 0) {
    if (todayAsLabel) return rtf.format(0, 'day') // "today"
    if (absMs < 3_600_000) return rtf.format(Math.trunc(diffMs / 60_000), 'minute')
    return rtf.format(Math.trunc(diffMs / 3_600_000), 'hour')
  }
  const absDays = Math.abs(dayDiff)
  if (absDays > maxRelativeDays) return formatDate(date, { dateStyle: 'medium' }, locale)
  if (absDays < 7) return rtf.format(dayDiff, 'day') // "yesterday", "3 days ago"
  return rtf.format(Math.round(dayDiff / 7), 'week') // "last week", "2 weeks ago"
}

export const setModal = (target: string, action: 'open' | 'close') => {
  const modal = document.getElementById(target) as HTMLDialogElement
  if (modal && action === 'open') modal.showModal()
  if (modal && action === 'close') modal.close()
}

export const formatNumber = (value: number): string =>
  new Intl.NumberFormat("en-US").format(value)

const fallbackUuid = (): string => {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === "x" ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/**
 * Generates a unique ID.
 * Uses crypto.randomUUID when available (modern browsers, Node 14.17+),
 * and falls back to a random-based UUID v4 otherwise.
 */
export const generateId = (prefix?: string): string => {
  const id =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : fallbackUuid()
  return prefix ? `${prefix}_${id}` : id
}

/**
 * Convert a string into a URL-friendly slug.
 * "Héllo, Wörld! It's 2026" -> "hello-world-its-2026"
 */
export const slugify = (input: string, options: { separator?: string; maxLength?: number } = {}): string => {
  const { separator = "-", maxLength } = options
  let slug = input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, separator)
    .replace(new RegExp(`^${escapeRegExp(separator)}+|${escapeRegExp(separator)}+$`, "g"), "")
  if (maxLength && slug.length > maxLength) {
    slug = slug
      .slice(0, maxLength)
      .replace(new RegExp(`${escapeRegExp(separator)}+$`), "")
  }
  return slug
}

const escapeRegExp = (s: string): string => {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

export const unfocusCurrentElement = (): void => {
  const activeElement = document.activeElement
  if (activeElement instanceof HTMLElement) activeElement.blur()
}

/**
 * Converts a string into a snake_case identifier.
 *
 * Normalizes the input by:
 * - Converting all characters to lowercase.
 * - Replacing spaces and special characters with underscores.
 * - Removing consecutive underscores.
 * - Removing leading and trailing underscores.
 * - Supporting accented characters.
 *
 * @param value - The input string to convert.
 * @returns The generated snake_case string.
 *
 * @example
 * generateCode("Generated Code")       // "generated_code"
 * generateCode("Hello World!")         // "hello_world"
 * generateCode("User Profile ID")      // "user_profile_id"
 * generateCode("  My Custom Code  ")   // "my_custom_code"
 * generateCode("Hello---World")        // "hello_world"
 */
export const generateCode = (value: string): string => {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
}

/**
 * Converts a kebab-case string into a title string.
 * The first word is capitalized, while the remaining words are lowercase.
 * Preserves "AI" as uppercase.
 *
 * @param lastPath - The kebab-case string to convert.
 * @returns The converted title string.
 */
export const getTitleFromLastPath = (lastPath: string): string => {
  return lastPath
    .split("-")
    .map((word, index) => {
      if (word.toLowerCase() === "ai") return "AI"
      return index === 0
        ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        : word.toLowerCase()
    })
    .join(" ")
}

const pseudonyms: string[] = [
  'Buddy', 'Botty', 'Bibi', 'Coco', 'Mimi', 'Momo',
  'Kiki', 'Pip', 'Poppy', 'Ollie', 'Toby', 'Niko',
  'Mochi', 'Bobo', 'Tiko', 'Byte', 'Bits', 'Pixel',
  'Chip', 'Nano', 'Nova', 'Astro', 'Zetta', 'Cybo',
  'Qbit', 'Sage', 'Merlin', 'Aria', 'Iris', 'Lexi',
  'Gizmo', 'Doodle', 'Bloop', 'Zippy', 'Wally', 'Beebo',
  'Buzzy', 'Noodle', 'Zuzu', 'Tinker', 'Fizz', 'Pogo',
  'Bubbles', 'Axiom', 'Cosmo', 'Cyra', 'Kairo', 'Lumi',
  'Vexa', 'Zeno', 'Elio', 'Lyra', 'Scout', 'Ally',
  'Genie', 'Nomi', 'Zumi', 'Bimo', 'Miko', 'Auri',
  'Zeni', 'Codi', 'Nubi', 'Rumi', 'Bot', 'Zen',
  'Pixo', 'Nexa', 'Kora', 'Lumo', 'Vivi', 'Tobi',
  'Nino', 'Pika', 'Sora', 'Zara', 'Kiku', 'Rolo',
  'Neko', 'Puff', 'Wisp', 'Glim', 'Spark', 'Blink',
  'Dash', 'Echo', 'Flux', 'Glitch', 'Kernel', 'Logic',
  'Orbit', 'Quark', 'Relay', 'Syntax', 'Vector', 'Wave',
  'Yotta', 'Zora', 'Aiko', 'Boba', 'Cleo', 'Dax',
  'Emmy', 'Finn', 'Gigi', 'Hana', 'Ivy', 'Juno',
  'Koda', 'Lila', 'Milo', 'Nia', 'Otto', 'Pax',
  'Quinn', 'Remi', 'Suki', 'Tessa', 'Uma', 'Vera',
  'Wren', 'Xeno', 'Yumi', 'Zeke', 'Arlo', 'Brix',
  'Coda', 'Dex', 'Ezra', 'Faye', 'Gale', 'Hart',
  'Indie', 'Jett', 'Kai', 'Lux', 'Moss', 'Nyx',
  'Opal', 'Poe', 'Rae', 'Sol', 'Tate', 'Uri',
  'Vale', 'Wynn', 'Xan', 'Yara', 'Zeph', 'Aero',
  'Bolt', 'Circuit', 'Data', 'Ember', 'Forge', 'Giga',
  'Helix', 'Ion', 'Jolt', 'Kite', 'Loom', 'Mech',
  'Node', 'Onyx', 'Pulse', 'Rune', 'Sync', 'Tess',
  'Unit', 'Volt', 'Warp', 'Xray', 'Yarn'
]

type PseudonymPair = { first: string; second: string }

export const generatePseudonymPair = (): PseudonymPair => {
  const names = [...pseudonyms]
  const firstIndex = Math.floor(Math.random() * names.length)
  const first = names.splice(firstIndex, 1)[0]
  const secondIndex = Math.floor(Math.random() * names.length)
  const second = names[secondIndex]
  return { first, second }
}
