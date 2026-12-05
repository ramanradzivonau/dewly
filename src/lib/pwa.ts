import { registerSW } from 'virtual:pwa-register'

const HOUR_MS = 60 * 60_000

/**
 * Registers the service worker and keeps the installed app current. iOS keeps a home-screen
 * app alive for days, so new versions are looked for when it comes back to the foreground and
 * hourly while it's open. With autoUpdate, a found version installs and the page reloads; the
 * user has just returned to the app, so there's no half-typed form to lose.
 */
export function startPwa() {
  if (!('serviceWorker' in navigator)) return

  registerSW({
    immediate: true,
    onRegisteredSW(swUrl, registration) {
      if (!registration) return

      const check = async () => {
        // Skip while offline or mid-install; a failed check just waits for the next one.
        if (!navigator.onLine || registration.installing) return
        try {
          // A no-store fetch first: if the worker file is unreachable, don't bother.
          const res = await fetch(swUrl, {
            cache: 'no-store',
            headers: { 'cache-control': 'no-cache' },
          })
          if (res.ok) await registration.update()
        } catch {
          // Network hiccup: try again later.
        }
      }

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') void check()
      })
      setInterval(() => void check(), HOUR_MS)
    },
  })
}
