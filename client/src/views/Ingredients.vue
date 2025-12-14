<template>
  <div class="container">
    <div class="card">
      <h1 class="card-header">Ingredients</h1>

      <div v-if="error" class="alert alert-error">{{ error }}</div>
      <div v-if="success" class="alert alert-success">{{ success }}</div>

      <div style="margin-bottom: 30px;">
        <h2>Add New Ingredient</h2>
        <form @submit.prevent="handleAddIngredient" style="display: flex; gap: 10px; align-items: flex-end;">
          <div class="form-group" style="flex: 2; margin-bottom: 0;">
            <label>Ingredient Name *</label>
            <input
              type="text"
              v-model="newIngredient.name"
              class="form-control"
              required
              placeholder="e.g., Vanilla Extract"
            />
          </div>
          <div class="form-group" style="flex: 1; margin-bottom: 0;">
            <label>Category</label>
            <input
              type="text"
              v-model="newIngredient.category"
              class="form-control"
              placeholder="e.g., Flavoring"
            />
          </div>
          <button type="submit" class="btn btn-primary" :disabled="loading">Add Ingredient</button>
        </form>
      </div>

      <div v-if="loading && ingredients.length === 0" style="text-align: center; padding: 40px;">
        Loading ingredients...
      </div>

      <div v-else>
        <h2>All Ingredients ({{ ingredients.length }})</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <thead>
            <tr style="background: #f0f0f0;">
              <th style="padding: 10px; text-align: left; border: 1px solid #ddd;">Name</th>
              <th style="padding: 10px; text-align: left; border: 1px solid #ddd;">Category</th>
              <th style="padding: 10px; text-align: center; border: 1px solid #ddd;">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ingredient in ingredients" :key="ingredient.id">
              <td style="padding: 10px; border: 1px solid #ddd;">{{ ingredient.name }}</td>
              <td style="padding: 10px; border: 1px solid #ddd;">{{ ingredient.category || '-' }}</td>
              <td style="padding: 10px; text-align: center; border: 1px solid #ddd;">
                <button @click="deleteIngredient(ingredient.id)" class="btn btn-danger btn-sm">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import api from '../services/api'

export default {
  name: 'Ingredients',
  setup() {
    const ingredients = ref([])
    const loading = ref(false)
    const error = ref('')
    const success = ref('')
    const newIngredient = ref({
      name: '',
      category: ''
    })

    const fetchIngredients = async () => {
      loading.value = true
      try {
        const response = await api.get('/ingredients')
        ingredients.value = response.data.ingredients
      } catch (err) {
        console.error('Error fetching ingredients:', err)
        error.value = 'Failed to load ingredients'
      } finally {
        loading.value = false
      }
    }

    const handleAddIngredient = async () => {
      if (!newIngredient.value.name.trim()) {
        error.value = 'Ingredient name is required'
        return
      }

      loading.value = true
      error.value = ''
      success.value = ''

      try {
        const response = await api.post('/ingredients', newIngredient.value)
        ingredients.value.push(response.data.ingredient)
        newIngredient.value = { name: '', category: '' }
        success.value = 'Ingredient added successfully!'
      } catch (err) {
        error.value = err.response?.data?.message || 'Failed to add ingredient'
      } finally {
        loading.value = false
      }
    }

    const deleteIngredient = async (id) => {
      if (!confirm('Are you sure you want to delete this ingredient?')) {
        return
      }

      try {
        await api.delete(`/ingredients/${id}`)
        ingredients.value = ingredients.value.filter(ing => ing.id !== id)
        success.value = 'Ingredient deleted successfully!'
      } catch (err) {
        error.value = err.response?.data?.message || 'Failed to delete ingredient'
      }
    }

    onMounted(() => {
      fetchIngredients()
    })

    return {
      ingredients,
      loading,
      error,
      success,
      newIngredient,
      handleAddIngredient,
      deleteIngredient
    }
  }
}
</script>

<style scoped>
.btn-sm {
  padding: 5px 10px;
  font-size: 14px;
}
</style>


