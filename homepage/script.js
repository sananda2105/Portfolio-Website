const copy = document.getElementById('copy')
const address = document.querySelector('.email')

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address.textContent.trim())
    copy.textContent = 'Copied!'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(address)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copy.textContent = 'Email selected'
  }
})
