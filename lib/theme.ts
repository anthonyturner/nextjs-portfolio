export const themeStorageKey = 'theme'

export const themeStartupScript = `
  (() => {
    let savedTheme
    try {
      savedTheme = window.localStorage.getItem(${JSON.stringify(themeStorageKey)})
    } catch {
      savedTheme = null
    }

    const isDark = savedTheme === 'dark' ||
      (savedTheme !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    document.documentElement.classList.toggle('dark', isDark)
  })()
`
