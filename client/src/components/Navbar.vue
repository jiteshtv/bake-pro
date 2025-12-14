<template>
  <nav class="navbar">
    <div class="navbar-content">
      <router-link to="/recipes" class="navbar-brand">🍰 BakePro</router-link>
      <div class="navbar-nav">
        <router-link to="/recipes" class="nav-link">Recipes</router-link>
        <router-link to="/ingredients" class="nav-link">Ingredients</router-link>
        <span class="nav-link">{{ user?.username }}</span>
        <button @click="logout" class="btn btn-secondary">Logout</button>
      </div>
    </div>
  </nav>
</template>

<script>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

export default {
  name: 'Navbar',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()

    const user = computed(() => authStore.user)

    const logout = () => {
      authStore.clearAuth()
      router.push('/login')
    }

    return {
      user,
      logout
    }
  }
}
</script>


