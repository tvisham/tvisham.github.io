/** True for a real URL; "#" marks a link that hasn't been filled in yet. */
export const isLiveUrl = (url: string | undefined): url is string => !!url && url !== "#";

/** "https://www.fox13seattle.com/news/…" → "fox13seattle.com" */
export const displayDomain = (url: string) => new URL(url).hostname.replace(/^www\./, "");
