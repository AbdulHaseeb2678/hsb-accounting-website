import { getRedirectResult, signInWithPopup, signInWithRedirect } from 'firebase/auth'
import { auth, googleProvider, sameOriginLogin } from './firebase'

const pending = 'hsb-google-login'
googleProvider.setCustomParameters({prompt:'select_account'})

export function googleError(error) {
  const messages = {
    'auth/popup-blocked':'The browser blocked the Google window. Try signing in in this tab.',
    'auth/popup-closed-by-user':'The Google window closed before sign-in finished. Try again in this tab.',
    'auth/cancelled-popup-request':'Another Google window is already open. Finish signing in there.',
    'auth/network-request-failed':'Could not reach Google. Check your connection or try email sign-in.',
    'auth/unauthorized-domain':'This site address is not authorized for Google sign-in. Open the HSB production site.',
    'auth/web-storage-unsupported':'Allow site storage for HSB, then try again.',
    'auth/account-exists-with-different-credential':'Use the original email and password for this account.',
    'auth/user-disabled':'This account is disabled. Contact HSB.',
    'auth/operation-not-allowed':'Google sign-in is disabled. Use email sign-in or contact HSB.'
  }
  const code = error?.code
  return (messages[code] || 'Google could not complete sign-in. Try the other sign-in option or use your email and password.') +
    (typeof code==='string' && code.startsWith('auth/') ? ' ('+code+')' : '')
}

export async function startGoogle(popup) {
  if (popup || !sameOriginLogin) return signInWithPopup(auth,googleProvider)
  try {
    sessionStorage.setItem(pending,'1')
    await signInWithRedirect(auth, googleProvider)
  } catch (error) {
    sessionStorage.removeItem(pending)
    throw error
  }
}

// Consume the result once, even when React remounts in development.
export const googleReturn = (async () => {
  try {
    if(!sameOriginLogin || !sessionStorage.getItem(pending)) return null
    sessionStorage.removeItem(pending)
    const result = await getRedirectResult(auth)
    return result?.user ? { signedIn:true } : { error:'Google sign-in did not finish. Try the popup or sign in with your email.' }
  } catch (error) {
    return { error:googleError(error) }
  }
})()
