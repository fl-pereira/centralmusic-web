<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

function handleLogout() {
  auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="home">
    <header class="home__header">
      <span class="home__brand">Central Music</span>
      <div class="home__user">
        <span class="home__username">{{ auth.username }}</span>
        <span class="home__role">{{ auth.role }}</span>
        <button class="btn-ghost" @click="handleLogout">Sair</button>
      </div>
    </header>

    <main class="home__content">
      <h1>Bem-vindo, {{ auth.username }}.</h1>
      <p>O login está funcionando. As telas de alunos, mensalidades e agenda entram nos próximos passos.</p>
    </main>
  </div>
</template>

<style scoped>
.home {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.home__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 32px;
  background: var(--color-plum-700);
  color: var(--color-text-on-dark);
}

.home__brand {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.25rem;
}

.home__user {
  display: flex;
  align-items: center;
  gap: 14px;
}

.home__username {
  font-weight: 500;
}

.home__role {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-gold-300);
  border: 1px solid var(--color-gold-600);
  border-radius: 999px;
  padding: 2px 10px;
}

.btn-ghost {
  background: transparent;
  border: 1px solid var(--color-text-on-dark-muted);
  color: var(--color-text-on-dark);
  border-radius: var(--radius-sm);
  padding: 6px 14px;
  cursor: pointer;
  font-size: 0.875rem;
}

.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.08);
}

.home__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 12px;
  padding: 32px;
}

.home__content p {
  color: var(--color-text-muted);
  max-width: 420px;
}
</style>
