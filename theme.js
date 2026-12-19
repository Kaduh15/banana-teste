(() => {
  const STORAGE_KEY = 'cbd.theme'
  const root = document.documentElement
  const button = document.querySelector('#theme-toggle')
  const status = document.querySelector('#theme-status')
  if (!button) return

  const media = window.matchMedia('(prefers-color-scheme: dark)')

  function readStoredTheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY)
      return value === 'light' || value === 'dark' ? value : null
    } catch (error) {
      return null
    }
  }

  function currentTheme() {
    const attribute = root.dataset.theme
    if (attribute === 'light' || attribute === 'dark') return attribute
    return media.matches ? 'dark' : 'light'
  }

  function render(announce) {
    const dark = currentTheme() === 'dark'
    button.setAttribute('aria-label', dark ? 'Alternar para o tema claro' : 'Alternar para o tema escuro')
    button.setAttribute('aria-pressed', String(dark))
    if (announce && status) status.textContent = dark ? 'Tema escuro aplicado.' : 'Tema claro aplicado.'
  }

  button.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch (error) {}
    render(true)
  })

  function onSystemChange() {
    if (root.dataset.theme) return
    if (readStoredTheme()) return
    render(false)
  }

  if (typeof media.addEventListener === 'function') media.addEventListener('change', onSystemChange)
  else if (typeof media.addListener === 'function') media.addListener(onSystemChange)

  render(false)
  button.hidden = false
})()
