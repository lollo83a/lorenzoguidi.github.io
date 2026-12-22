(() => {
  const root = '/lorenzoguidi.github.io/'
  if (location.origin !== 'https://lollo83a.github.io' || !location.pathname.startsWith(root)) return
  const id = 'G-L2VC4D4VX7'
  const key = root + 'analytics-v1'
  const duration = 180 * 86400
  const panel = document.getElementById('consent')
  const manage = document.getElementById('manage')
  const deny = document.getElementById('deny')
  const allow = document.getElementById('allow')
  let running = false
  let timer
  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      if (saved && saved.until > Date.now()) return saved
    } catch {}
    return null
  }
  function apply(choice) {
    clearTimeout(timer)
    panel.hidden = !!choice
    if (!choice || !choice.yes) {
      window['ga-disable-' + id] = true
      for (const pair of document.cookie.split(';')) {
        const name = pair.trim().split('=')[0]
        if (/^lg_ga(?:_|$)/.test(name)) document.cookie = name + '=; Max-Age=0; Path=' + root + '; Secure'
      }
      if (running) location.reload()
      return
    }
    timer = setTimeout(() => apply(read()), Math.min(86400000, choice.until - Date.now()))
    if (running) return
    running = true
    window['ga-disable-' + id] = false
    window.dataLayer = window.dataLayer || []
    function gtag(){ window.dataLayer.push(arguments) }
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    gtag('js', new Date())
    gtag('config',id,{
      cookie_domain:'none',cookie_path:root,cookie_prefix:'lg',cookie_expires:duration,cookie_update:false,
      allow_google_signals:false,allow_ad_personalization_signals:false
    })
    const tag = document.createElement('script')
    tag.async = true
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
    document.head.appendChild(tag)
  }
  function save(yes) {
    const value = {yes, until:Date.now()+duration*1000}
    try { localStorage.setItem(key,JSON.stringify(value)) } catch {}
    apply(value)
  }
  manage.hidden = false
  manage.onclick = () => { panel.hidden = false; deny.focus() }
  deny.onclick = () => save(false)
  allow.onclick = () => save(true)
  window.addEventListener('storage', e => { if (!e.key || e.key === key) apply(read()) })
  apply(read())
})()
