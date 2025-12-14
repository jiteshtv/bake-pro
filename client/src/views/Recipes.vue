<template>
  <div class="container">
    <div class="card">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h1 class="card-header">My Recipes</h1>
        <router-link to="/recipes/new" class="btn btn-primary">+ New Recipe</router-link>
      </div>

      <div v-if="loading" style="text-align: center; padding: 40px;">
        Loading recipes...
      </div>

      <div v-else-if="recipes.length === 0" style="text-align: center; padding: 40px; color: #666;">
        <p>No recipes yet. Create your first recipe!</p>
        <router-link to="/recipes/new" class="btn btn-primary" style="margin-top: 20px;">Create Recipe</router-link>
      </div>

      <div v-else class="grid">
        <div
          v-for="recipe in recipes"
          :key="recipe.id"
          class="recipe-card"
          @click="viewRecipe(recipe.id)"
        >
          <img
            v-if="recipe.image_url"
            :src="getImageUrl(recipe.image_url)"
            :alt="recipe.name"
            class="recipe-image"
          />
          <div v-else class="recipe-image" style="background: #f0f0f0; display: flex; align-items: center; justify-content: center; color: #999;">
            No Image
          </div>
          <div class="recipe-content">
            <h3 class="recipe-title">{{ recipe.name }}</h3>
            <p class="recipe-description">{{ recipe.description || 'No description' }}</p>
            <p style="color: #667eea; font-weight: 600;">Base Portion: {{ recipe.base_portion }}</p>
            <div class="recipe-actions">
              <button @click.stop="viewRecipe(recipe.id)" class="btn btn-primary" style="flex: 1;">View</button>
              <button @click.stop="editRecipe(recipe.id)" class="btn btn-secondary" style="flex: 1;">Edit</button>
              <button @click.stop="deleteRecipe(recipe.id)" class="btn btn-danger" style="flex: 1;">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'
import { getImageUrl } from '../utils/images'

export default {
  name: 'Recipes',
  setup() {
    const router = useRouter()
    const recipes = ref([])
    const loading = ref(true)

    const fetchRecipes = async () => {
      try {
        const response = await api.get('/recipes')
        recipes.value = response.data.recipes
      } catch (error) {
        console.error('Error fetching recipes:', error)
        alert('Failed to load recipes')
      } finally {
        loading.value = false
      }
    }


    const viewRecipe = (id) => {
      router.push(`/recipes/${id}`)
    }

    const editRecipe = (id) => {
      router.push(`/recipes/edit/${id}`)
    }

    const deleteRecipe = async (id) => {
      if (!confirm('Are you sure you want to delete this recipe?')) {
        return
      }

      try {
        await api.delete(`/recipes/${id}`)
        recipes.value = recipes.value.filter(r => r.id !== id)
        alert('Recipe deleted successfully')
      } catch (error) {
        console.error('Error deleting recipe:', error)
        alert('Failed to delete recipe')
      }
    }

    onMounted(() => {
      fetchRecipes()
    })

    return {
      recipes,
      loading,
      getImageUrl,
      viewRecipe,
      editRecipe,
      deleteRecipe
    }
  }
}
</script>

