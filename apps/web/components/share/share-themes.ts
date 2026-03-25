export type ShareTheme = 'minimal' | 'postcard' | 'dark' | 'neon'

export interface ShareThemeConfig {
  name: string
  label: string
  background: string
  textColor: string
  accentColor: string
  borderColor: string
  cardBg: string
}

export const shareThemes: Record<ShareTheme, ShareThemeConfig> = {
  minimal: {
    name: 'minimal',
    label: '简约',
    background: 'bg-white dark:bg-zinc-950',
    textColor: 'text-zinc-900 dark:text-zinc-100',
    accentColor: 'text-zinc-500',
    borderColor: 'border-zinc-200 dark:border-zinc-800',
    cardBg: 'bg-zinc-50 dark:bg-zinc-900',
  },
  postcard: {
    name: 'postcard',
    label: '明信片',
    background: 'bg-amber-50 dark:bg-amber-950',
    textColor: 'text-amber-900 dark:text-amber-100',
    accentColor: 'text-amber-600 dark:text-amber-400',
    borderColor: 'border-amber-200 dark:border-amber-800',
    cardBg: 'bg-white dark:bg-amber-900/50',
  },
  dark: {
    name: 'dark',
    label: '暗夜',
    background: 'bg-slate-950',
    textColor: 'text-slate-100',
    accentColor: 'text-blue-400',
    borderColor: 'border-slate-800',
    cardBg: 'bg-slate-900',
  },
  neon: {
    name: 'neon',
    label: '霓虹',
    background: 'bg-gray-950',
    textColor: 'text-white',
    accentColor: 'text-fuchsia-400',
    borderColor: 'border-fuchsia-500/30',
    cardBg: 'bg-gray-900/80',
  },
}

export const themeList = Object.values(shareThemes)
