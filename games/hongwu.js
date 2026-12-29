// Isolate the campaign's canvas, keyboard shortcuts and music from the lobby.
export function mount(root, api) {
  const modal = root.closest('dialog')
  const frame = document.createElement('iframe')
  frame.title = '洪武 · 从布衣到帝王'
  frame.src = './games/hongwu/'
  frame.allowFullscreen = true
  frame.dataset.muted = String(!api.audioOn)
  const link = document.createElement('a')
  link.href = frame.src
  link.textContent = '独立打开 ↗'
  link.target = '_blank'
  link.rel = 'noopener'
  modal.classList.add('hongwu')
  modal.querySelector('.game-bar').append(link)
  frame.onload = () => {
    if (!frame.isConnected) return
    const doc = frame.contentDocument
    if (!doc) return
    doc.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !e.repeat && doc.querySelector('#layer[hidden]') &&
          doc.querySelector('.cover') && !doc.fullscreenElement) {
        e.preventDefault()
        e.stopPropagation()
        api.leave()
      }
    }, true)
    frame.focus({preventScroll: true})
  }
  root.replaceChildren(frame)
  return () => {
    frame.onload = null
    frame.remove()
    link.remove()
    modal.classList.remove('hongwu')
  }
}
