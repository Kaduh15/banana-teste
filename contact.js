const phone = '(11) 98842-7310'

for (const button of document.querySelectorAll('[data-copy-phone]')) {
  const feedback = button.parentElement.querySelector('[role="status"]')

  button.addEventListener('click', async () => {
    feedback.textContent = ''

    try {
      await navigator.clipboard.writeText(phone)
      feedback.textContent = `Número ${phone} copiado para a área de transferência!`
    } catch {
      feedback.textContent = `Não foi possível copiar. Selecione ${phone} e copie manualmente ou toque no número para ligar.`
    }
  })

  button.hidden = false
}
