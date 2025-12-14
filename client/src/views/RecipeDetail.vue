<template>
  <div class="container">
    <div v-if="loading" style="text-align: center; padding: 40px;">
      Loading recipe...
    </div>

    <div v-else-if="recipe" class="card">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h1 class="card-header">{{ recipe.name }}</h1>
        <div>
          <button @click="printRecipe" class="btn btn-primary no-print">Print</button>
          <router-link to="/recipes" class="btn btn-secondary no-print">Back</router-link>
        </div>
      </div>

      <div v-if="recipe.image_url" style="margin-bottom: 20px;">
        <img
          :src="getImageUrl(recipe.image_url)"
          :alt="recipe.name"
          style="width: 100%; max-width: 600px; border-radius: 10px;"
        />
      </div>

      <div class="form-group">
        <label>Portion Size:</label>
        <input
          type="number"
          v-model.number="portionSize"
          class="form-control"
          style="width: 200px;"
          min="0.1"
          step="0.1"
          @input="calculateIngredients"
        />
        <small style="color: #666;">Base portion: {{ recipe.base_portion }}</small>
      </div>

      <div style="margin-bottom: 30px;">
        <h2>Description</h2>
        <p style="color: #666; white-space: pre-wrap;">{{ recipe.description || 'No description' }}</p>
      </div>

      <div style="margin-bottom: 30px;">
        <h2>Ingredients</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background: #f0f0f0;">
              <th style="padding: 10px; text-align: left; border: 1px solid #ddd;">Ingredient</th>
              <th style="padding: 10px; text-align: right; border: 1px solid #ddd;">Measurement</th>
              <th style="padding: 10px; text-align: left; border: 1px solid #ddd;">Unit</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ing in calculatedIngredients" :key="ing.id">
              <td style="padding: 10px; border: 1px solid #ddd;">{{ ing.ingredient_name }}</td>
              <td style="padding: 10px; text-align: right; border: 1px solid #ddd;">
                <strong>{{ ing.calculated_measurement || ing.measurement }}</strong>
              </td>
              <td style="padding: 10px; border: 1px solid #ddd;">{{ ing.unit }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="margin-bottom: 30px;">
        <h2>Instructions</h2>
        <div style="color: #666; white-space: pre-wrap;">{{ recipe.instructions || 'No instructions' }}</div>
      </div>

      <div class="no-print" style="margin-top: 30px;">
        <router-link :to="`/recipes/edit/${recipe.id}`" class="btn btn-primary">Edit Recipe</router-link>
      </div>
    </div>

    <div v-else class="card">
      <p>Recipe not found</p>
      <router-link to="/recipes" class="btn btn-secondary">Back to Recipes</router-link>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'
import { getImageUrl } from '../utils/images'

export default {
  name: 'RecipeDetail',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const recipe = ref(null)
    const loading = ref(true)
    const portionSize = ref(1)
    const calculatedIngredients = ref([])

    const fetchRecipe = async () => {
      try {
        const response = await api.get(`/recipes/${route.params.id}`)
        recipe.value = response.data.recipe
        portionSize.value = recipe.value.base_portion
        calculatedIngredients.value = recipe.value.ingredients || []
      } catch (error) {
        console.error('Error fetching recipe:', error)
        alert('Failed to load recipe')
        router.push('/recipes')
      } finally {
        loading.value = false
      }
    }


    const calculateIngredients = async () => {
      if (!recipe.value || !portionSize.value) {
        return
      }

      try {
        const response = await api.get(`/recipes/${route.params.id}/calculate`, {
          params: { portion: portionSize.value }
        })
        calculatedIngredients.value = response.data.ingredients
      } catch (error) {
        console.error('Error calculating ingredients:', error)
        // Fallback to manual calculation
        const ratio = portionSize.value / recipe.value.base_portion
        calculatedIngredients.value = recipe.value.ingredients.map(ing => ({
          ...ing,
          calculated_measurement: (ing.measurement * ratio).toFixed(2)
        }))
      }
    }

    const printRecipe = () => {
      window.print()
    }

    onMounted(() => {
      fetchRecipe()
    })

    watch(portionSize, () => {
      calculateIngredients()
    })

    return {
      recipe,
      loading,
      portionSize,
      calculatedIngredients,
      getImageUrl,
      calculateIngredients,
      printRecipe
    }
  }
}
</script>

<style scoped>
@media print {
  .no-print {
    display: none !important;
  }
  
  .card {
    box-shadow: none;
    border: none;
  }
}
</style>

