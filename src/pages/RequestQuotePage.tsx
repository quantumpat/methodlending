import { useEffect, useState } from 'react'

const FORM_ID = 'U8aJhSFaofCQPUowojHC'
const FORM_IFRAME_ID = 'inline-U8aJhSFaofCQPUowojHC'
const CALENDAR_IFRAME_ID = '6Q8mdj3PWaajnwQPSB2Q_website'
const CALENDAR_ID = '6Q8mdj3PWaajnwQPSB2Q'
const FORM_EMBED_SCRIPT_ID = 'ghl-form-embed'
const FORM_EMBED_SCRIPT_SRC = 'https://link.msgsndr.com/js/form_embed.js'
const SAFETY_NET_MS = 3000

// form_embed.js sets this once it has registered its message listener. It guards only that
// listener, so appending the script again never adds a second handler.
const ghlHandlerRegistered = () =>
  Boolean((window as Window & { __ghl_message_handler_registered__?: boolean }).__ghl_message_handler_registered__)

// form_embed.js hides each iframe until the iframe reports in. If that message is missed, this
// makes the iframe visible again.
const revealIfHidden = (iframe: HTMLElement | null) => {
  if (iframe === null) return
  const { style } = iframe
  if (style.opacity === '0' || style.visibility === 'hidden' || style.left === '-9999px') {
    style.opacity = '1'
    style.visibility = 'visible'
    style.pointerEvents = 'auto'
    style.position = 'static'
    style.left = 'auto'
  }
}

const isGhlOrigin = (origin: string) => {
  let hostname: string
  try {
    hostname = new URL(origin).hostname
  } catch {
    return false
  }
  return (
    hostname === 'leadconnectorhq.com' ||
    hostname === 'msgsndr.com' ||
    hostname.endsWith('.leadconnectorhq.com') ||
    hostname.endsWith('.msgsndr.com')
  )
}

// In-memory flags back up sessionStorage, which can be unavailable (private mode, blocked storage)
const leadsSent: Record<string, boolean> = {}

const trackLeadOnce = (storageKey: string, contentName: string) => {
  if (leadsSent[storageKey]) return false
  try {
    if (window.sessionStorage.getItem(storageKey)) {
      leadsSent[storageKey] = true
      return false
    }
    window.sessionStorage.setItem(storageKey, '1')
  } catch {
    // Storage unavailable: the in-memory flag still dedupes within this page load
  }
  leadsSent[storageKey] = true
  window.fbq?.('track', 'Lead', { content_name: contentName }, { eventID: crypto.randomUUID() })
  return true
}

// On an in-site return visit form_embed.js renames the form iframe (for example to
// inline-U8aJhSFaofCQPUowojHC___1), so find it by src first, then by id prefix, never by exact id only
const formIframe = () =>
  document.querySelector<HTMLIFrameElement>(`iframe[src*="/widget/form/${FORM_ID}"]`) ??
  document.querySelector<HTMLIFrameElement>(`iframe[id^="${FORM_IFRAME_ID}"]`)

const iframeWindow = (id: string) =>
  (document.getElementById(id) as HTMLIFrameElement | null)?.contentWindow

// Reads only the action name (e.data[0]) and, for bookings, the calendar id. The rest of the
// message can hold the visitor's contact details and is never read, stored, or logged.
const handleGhlMessage = (event: MessageEvent) => {
  if (!isGhlOrigin(event.origin) || !Array.isArray(event.data)) return

  const action: unknown = event.data[0]
  let leadFired = false

  if (action === 'set-sticky-contacts' && event.source && event.source === formIframe()?.contentWindow) {
    leadFired = trackLeadOnce('ml_lead_form', 'website_form')
  } else if (
    action === 'msgsndr-booking-complete' &&
    event.source &&
    event.source === iframeWindow(CALENDAR_IFRAME_ID)
  ) {
    const details: unknown = event.data[1]
    const calendarId =
      details && typeof details === 'object' ? (details as { calendarId?: unknown }).calendarId : undefined
    if (calendarId === undefined || calendarId === CALENDAR_ID) {
      leadFired = trackLeadOnce('ml_lead_booking', 'website_booking')
    }
  }

  if (new URLSearchParams(window.location.search).get('pixel_debug') === '1') {
    console.info('[pixel_debug]', typeof action === 'string' ? action : '(non-string action)', { leadFired })
  }
}

const RequestQuotePage = () => {
  // If the GHL listener is already registered (a return visit), the iframes can render right away.
  // Otherwise they wait for the script, so the listener exists before the iframes post to it.
  const [ready, setReady] = useState(ghlHandlerRegistered)

  useEffect(() => {
    // Appended fresh on every visit: each run rescans the page and sets up the iframes it finds
    document.getElementById(FORM_EMBED_SCRIPT_ID)?.remove()
    const script = document.createElement('script')
    script.id = FORM_EMBED_SCRIPT_ID
    script.src = FORM_EMBED_SCRIPT_SRC
    script.async = true
    // If the script fails to load, the iframes still render, just without GHL's resizing
    script.onload = () => setReady(true)
    script.onerror = () => setReady(true)
    document.body.appendChild(script)
    return () => {
      script.onload = null
      script.onerror = null
    }
  }, [])

  useEffect(() => {
    window.addEventListener('message', handleGhlMessage)
    return () => window.removeEventListener('message', handleGhlMessage)
  }, [])

  useEffect(() => {
    if (!ready) return
    const timer = window.setTimeout(() => {
      revealIfHidden(formIframe())
      revealIfHidden(document.getElementById(CALENDAR_IFRAME_ID))
    }, SAFETY_NET_MS)
    return () => window.clearTimeout(timer)
  }, [ready])

  return (
    <main>
      <section id="request-hero" className="hero-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-8">
              <p className="text-uppercase text-primary fw-semibold mb-2">Request a Quote</p>
              <h1 className="display-5 fw-bold">Tell us about your deal, or book a 20-minute call.</h1>
              <p className="lead text-muted">Use the form or the calendar below.</p>
            </div>
          </div>

          <div className="row g-4 mt-2">
            <div className="col-12 col-lg-6">
              <h2 className="h4 fw-semibold mb-3">Have us reach out</h2>
              {ready ? (
                <iframe
                  src="https://api.leadconnectorhq.com/widget/form/U8aJhSFaofCQPUowojHC"
                  id="inline-U8aJhSFaofCQPUowojHC"
                  style={{ width: '100%', minHeight: '1150px', border: 'none', borderRadius: '3px' }}
                  data-layout="{'id':'INLINE'}"
                  data-trigger-type="alwaysShow"
                  data-trigger-value=""
                  data-activation-type="alwaysActivated"
                  data-activation-value=""
                  data-deactivation-type="neverDeactivate"
                  data-deactivation-value=""
                  data-form-name="Website Quote Form"
                  data-layout-iframe-id="inline-U8aJhSFaofCQPUowojHC"
                  data-form-id="U8aJhSFaofCQPUowojHC"
                  title="Website Quote Form"
                ></iframe>
              ) : (
                <div className="text-muted" style={{ minHeight: '1150px' }}>
                  Loading...
                </div>
              )}
            </div>
            <div className="col-12 col-lg-6">
              <h2 className="h4 fw-semibold mb-3">Pick a time for a 20-minute call</h2>
              {ready ? (
                <iframe
                  src="https://api.leadconnectorhq.com/widget/bookings/website-method-lending"
                  id="6Q8mdj3PWaajnwQPSB2Q_website"
                  title="Call with Method Lending"
                  style={{ width: '100%', minHeight: '900px', border: 'none', overflow: 'hidden' }}
                  scrolling="no"
                ></iframe>
              ) : (
                <div className="text-muted" style={{ minHeight: '900px' }}>
                  Loading...
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default RequestQuotePage
