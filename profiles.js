const profileTabs = document.querySelector('#profile-tabs')
const profilePanel = document.querySelector('#profile-panel')
const tabs = [...profileTabs.querySelectorAll('[data-select]')]
const profileContent = document.querySelectorAll('[data-profile]')
const logistics = document.querySelectorAll('[data-logistics]')
const jumps = document.querySelectorAll('[data-jump]')

function selectProfile(tab) {
  const profile = tab.dataset.select

  for (const candidate of tabs) {
    const active = candidate === tab
    candidate.setAttribute('aria-selected', String(active))
    candidate.tabIndex = active ? 0 : -1
  }

  for (const element of profileContent) {
    element.hidden = element.dataset.profile !== profile
  }

  for (const card of logistics) {
    card.classList.toggle('is-active', card.dataset.logistics === profile)
  }

  for (const jump of jumps) {
    jump.hidden = jump.dataset.jump === profile
  }

  profilePanel.setAttribute('aria-labelledby', tab.id)
  document.documentElement.dataset.activeProfile = profile
}

profileTabs.setAttribute('role', 'tablist')
profileTabs.setAttribute('aria-labelledby', 'perfil-titulo')
profilePanel.setAttribute('role', 'tabpanel')

for (const [index, tab] of tabs.entries()) {
  tab.setAttribute('role', 'tab')
  tab.setAttribute('aria-controls', profilePanel.id)
  tab.addEventListener('click', () => selectProfile(tab))
  tab.addEventListener('keydown', (event) => {
    const destinations = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }

    if (!Object.hasOwn(destinations, event.key)) return

    event.preventDefault()
    const next = tabs[destinations[event.key]]
    selectProfile(next)
    next.focus({ preventScroll: true })
  })
}

for (const jump of jumps) {
  jump.addEventListener('click', () => {
    const tab = tabs.find((candidate) => candidate.dataset.select === jump.dataset.jump)
    selectProfile(tab)
    tab.focus()
    tab.scrollIntoView({ block: 'center' })
  })
}

selectProfile(tabs[0])
profileTabs.hidden = false
