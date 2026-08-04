import { defineStore } from 'pinia'
import { login as loginRequest } from '../api/auth'

const STORAGE_KEY = 'centralmusic.auth'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => {
    const saved = loadFromStorage()
    return {
      token: saved?.token ?? null,
      username: saved?.username ?? null,
      role: saved?.role ?? null,
    }
  },

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(username, password) {
      const data = await loginRequest(username, password)
      this.token = data.token
      this.username = data.username
      this.role = data.role
      this.persist()
    },

    logout() {
      this.token = null
      this.username = null
      this.role = null
      localStorage.removeItem(STORAGE_KEY)
    },

    persist() {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ token: this.token, username: this.username, role: this.role })
      )
    },
  },
})
