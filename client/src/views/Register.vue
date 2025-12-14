<template>
  <div class="login-container">
    <div class="login-card">
      <h1 class="login-title">🍰 BakePro</h1>
      <h2>Register</h2>
      
      <div v-if="error" class="alert alert-error">{{ error }}</div>
      <div v-if="success" class="alert alert-success">{{ success }}</div>
      
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label>Username</label>
          <input
            type="text"
            v-model="username"
            class="form-control"
            required
            placeholder="Choose a username"
          />
        </div>
        
        <div class="form-group">
          <label>Email</label>
          <input
            type="email"
            v-model="email"
            class="form-control"
            required
            placeholder="Enter your email"
          />
        </div>
        
        <div class="form-group">
          <label>Password</label>
          <input
            type="password"
            v-model="password"
            class="form-control"
            required
            placeholder="Create a password"
            minlength="6"
          />
        </div>
        
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? 'Creating account...' : 'Register' }}
        </button>
      </form>
      
      <p style="margin-top: 20px; text-align: center;">
        Already have an account? 
        <router-link to="/login">Login here</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import api from '../services/api'

export default {
  name: 'Register',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    
    const username = ref('')
    const email = ref('')
    const password = ref('')
    const error = ref('')
    const success = ref('')
    const loading = ref(false)

    const handleRegister = async () => {
      error.value = ''
      success.value = ''
      loading.value = true

      try {
        const response = await api.post('/auth/register', {
          username: username.value,
          email: email.value,
          password: password.value
        })

        success.value = 'Account created successfully! Redirecting...'
        authStore.setAuth(response.data.token, response.data.user)
        
        setTimeout(() => {
          router.push('/recipes')
        }, 1500)
      } catch (err) {
        console.error('Registration error:', err);
        console.error('Error response:', err.response);
        
        if (err.response?.data?.message) {
          error.value = err.response.data.message;
        } else if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
          error.value = 'Cannot connect to server. Make sure the backend server is running on http://localhost:3001';
        } else {
          error.value = err.message || 'Registration failed. Please try again.';
        }
      } finally {
        loading.value = false
      }
    }

    return {
      username,
      email,
      password,
      error,
      success,
      loading,
      handleRegister
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.login-card {
  background: white;
  border-radius: 10px;
  padding: 40px;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.login-title {
  text-align: center;
  font-size: 48px;
  margin-bottom: 10px;
}

.login-card h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

.login-card form {
  margin-top: 20px;
}

.login-card .btn {
  width: 100%;
  margin-top: 10px;
}
</style>

