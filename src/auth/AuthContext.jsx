import {createContext, useContext, useEffect, useState} from 'react'

const AuthContext = createContext(null)
const ACCOUNTS_KEY = 'vaygo.demo.accounts'
const SESSION_KEY = 'vaygo.demo.session'

function readAccounts() {
  const accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]')
  if (!Array.isArray(accounts)) throw new Error('Saved demo accounts could not be read.')
  return accounts
}

function readSession() {
  try {
    const email = sessionStorage.getItem(SESSION_KEY)
    const account = email && readAccounts().find(account => account.email === email)
    return account ? {name: account.name, email: account.email} : null
  } catch {
    return null
  }
}

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({name: 'PBKDF2', salt: new Uint8Array(salt), iterations: 210000, hash: 'SHA-256'}, key, 256)
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, '0')).join('')
}

export function AuthProvider({children}) {
  const [user, setUser] = useState(readSession)

  useEffect(() => {
    const sync = event => {
      if (event.key === ACCOUNTS_KEY || event.key === null) setUser(readSession())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  async function authenticate(mode, {name, email, password}) {
    if (!crypto.subtle) throw new Error('Open this site on localhost or HTTPS to use demo accounts.')
    const normalizedEmail = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) throw new Error('Enter a valid email address.')
    let account
    try {
      if (mode === 'signup') {
        if (name.trim().length < 2 || name.trim().length > 80) throw new Error('Enter a name between 2 and 80 characters.')
        if (password.length < 8 || password.length > 128) throw new Error('Use a password between 8 and 128 characters.')
        const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)))
        const hash = await hashPassword(password, salt)
        const accounts = readAccounts()
        if (accounts.some(item => item.email === normalizedEmail)) throw new Error('An account with this email already exists. Please log in.')
        account = {name: name.trim(), email: normalizedEmail, salt, hash}
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, account]))
      } else {
        account = readAccounts().find(item => item.email === normalizedEmail)
        if (!account || await hashPassword(password, account.salt) !== account.hash) throw new Error('Email or password is incorrect.')
      }
      sessionStorage.setItem(SESSION_KEY, account.email)
      setUser({name: account.name, email: account.email})
    } catch (error) {
      if (['SecurityError', 'QuotaExceededError'].includes(error.name)) throw new Error('Allow browser storage to use demo accounts. Your browser may be blocking it.')
      throw error
    }
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return <AuthContext.Provider value={{user, authenticate, logout}}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
