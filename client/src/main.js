import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './style.css'

// Import Vercel Speed Insights
import { injectSpeedInsights } from '@vercel/speed-insights'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

app.mount('#app')

// Inject Vercel Speed Insights on client side
injectSpeedInsights()


