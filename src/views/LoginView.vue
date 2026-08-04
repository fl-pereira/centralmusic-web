<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const username = ref('')
const password = ref('')
const isLoading = ref(false)
const errorMessage = ref('')

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

async function handleSubmit() {
  errorMessage.value = ''

  if (!username.value.trim() || !password.value) {
    errorMessage.value = 'Preencha usuário e senha para continuar.'
    return
  }

  isLoading.value = true
  try {
    await auth.login(username.value.trim(), password.value)
    const redirectTo = route.query.redirect || { name: 'home' }
    router.push(redirectTo)
  } catch (err) {
    if (err.response?.status === 401) {
      errorMessage.value = 'Usuário ou senha inválidos.'
    } else {
      errorMessage.value = 'Não foi possível conectar ao servidor. Tente novamente.'
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-page__brand">
      <svg class="staff" viewBox="0 0 400 320" aria-hidden="true">
        <line x1="20" y1="90" x2="380" y2="90" />
        <line x1="20" y1="120" x2="380" y2="120" />
        <line x1="20" y1="150" x2="380" y2="150" />
        <line x1="20" y1="180" x2="380" y2="180" />
        <line x1="20" y1="210" x2="380" y2="210" />

        <g class="note">
          <ellipse cx="90" cy="150" rx="7" ry="5.5" transform="rotate(-18 90 150)" />
          <line x1="96.5" y1="147" x2="96.5" y2="105" />
        </g>
        <g class="note note--dim">
          <ellipse cx="160" cy="180" rx="7" ry="5.5" transform="rotate(-18 160 180)" />
          <line x1="166.5" y1="177" x2="166.5" y2="130" />
        </g>
        <g class="note">
          <ellipse cx="235" cy="120" rx="7" ry="5.5" transform="rotate(-18 235 120)" />
          <line x1="241.5" y1="117" x2="241.5" y2="75" />
        </g>
        <g class="note note--dim">
          <ellipse cx="305" cy="165" rx="7" ry="5.5" transform="rotate(-18 305 165)" />
          <line x1="311.5" y1="162" x2="311.5" y2="118" />
        </g>
      </svg>

      <div class="brand-content">
        <span class="brand-eyebrow">Escola de música</span>
        <h1 class="brand-title">Central<br />Music</h1>
        <p class="brand-tagline">Alunos, horários e mensalidades, tudo afinado num só lugar.</p>
      </div>
    </div>

    <div class="login-page__form">
      <form class="login-card" @submit.prevent="handleSubmit" novalidate>
        <h2 class="login-card__title">Entrar</h2>
        <p class="login-card__subtitle">Acesse o painel administrativo</p>

        <div v-if="errorMessage" class="alert alert--danger" role="alert">
          {{ errorMessage }}
        </div>

        <label class="field">
          <span class="field__label">Usuário</span>
          <input
            v-model="username"
            type="text"
            autocomplete="username"
            placeholder="admin"
            :disabled="isLoading"
          />
        </label>

        <label class="field">
          <span class="field__label">Senha</span>
          <input
            v-model="password"
            type="password"
            autocomplete="current-password"
            placeholder="••••••••"
            :disabled="isLoading"
          />
        </label>

        <button type="submit" class="btn-primary" :disabled="isLoading">
          {{ isLoading ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
}

.login-page__brand {
  flex: 1;
  position: relative;
  background: var(--color-plum-700);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 48px;
}

.staff {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.staff line {
  stroke: var(--color-gold-300);
  stroke-width: 1.2;
  opacity: 0.28;
}

.note ellipse {
  fill: var(--color-gold-300);
  opacity: 0.55;
}

.note line {
  stroke: var(--color-gold-300);
  stroke-width: 1.4;
  opacity: 0.55;
}

.note--dim ellipse,
.note--dim line {
  opacity: 0.32;
}

.brand-content {
  position: relative;
  z-index: 1;
  max-width: 380px;
}

.brand-eyebrow {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-gold-300);
  margin-bottom: 20px;
}

.brand-title {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 500;
  font-size: clamp(2.5rem, 5vw, 3.75rem);
  line-height: 1.05;
  color: var(--color-text-on-dark);
  margin-bottom: 20px;
}

.brand-tagline {
  font-size: 1.0625rem;
  line-height: 1.5;
  color: var(--color-text-on-dark-muted);
}

.login-page__form {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  background: var(--color-paper);
}

.login-card {
  width: 100%;
  max-width: 360px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.login-card__title {
  font-size: 1.75rem;
}

.login-card__subtitle {
  color: var(--color-text-muted);
  margin-top: -8px;
  margin-bottom: 4px;
}

.alert {
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
}

.alert--danger {
  background: var(--color-danger-bg);
  color: var(--color-danger);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field__label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-muted);
}

.field input {
  padding: 11px 14px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-sm);
  font-size: 1rem;
  color: var(--color-text);
  background: #fff;
  transition: border-color 0.15s ease;
}

.field input:focus {
  border-color: var(--color-plum-500);
}

.field input:disabled {
  opacity: 0.6;
}

.btn-primary {
  margin-top: 8px;
  padding: 12px 18px;
  border: none;
  border-radius: var(--radius-sm);
  background: var(--color-plum-700);
  color: var(--color-text-on-dark);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease;
}

.btn-primary:hover:not(:disabled) {
  background: var(--color-plum-500);
}

.btn-primary:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

@media (max-width: 780px) {
  .login-page {
    flex-direction: column;
  }

  .login-page__brand {
    flex: none;
    padding: 40px 32px;
    min-height: 240px;
  }

  .brand-title {
    font-size: 2.25rem;
  }
}
</style>
