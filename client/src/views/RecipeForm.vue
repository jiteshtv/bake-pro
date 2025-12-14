<template>
  <div class="container">
    <div class="card">
      <h1 class="card-header">{{ isEdit ? 'Edit Recipe' : 'New Recipe' }}</h1>

      <div v-if="error" class="alert alert-error">{{ error }}</div>
      <div v-if="success" class="alert alert-success">{{ success }}</div>

      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label>Recipe Name *</label>
          <input
            type="text"
            v-model="form.name"
            class="form-control"
            required
            placeholder="e.g., Chocolate Cake"
          />
        </div>

        <div class="form-group">
          <label>Description</label>
          <textarea
            v-model="form.description"
            class="form-control"
            placeholder="Describe your recipe..."
            rows="3"
          />
        </div>

        <div class="form-group">
          <label>Base Portion *</label>
          <input
            type="number"
            v-model.number="form.base_portion"
            class="form-control"
            required
            min="0.1"
            step="0.1"
            placeholder="e.g., 8 (serves 8 people)"
          />
          <small style="color: #666;">This is the default serving size for the recipe</small>
        </div>

        <div class="form-group">
          <label>Recipe Image</label>
          <input
            type="file"
            @change="handleImageChange"
            accept="image/*"
            class="form-control"
          />
          <div v-if="imagePreview" style="margin-top: 10px;">
            <img :src="imagePreview" alt="Preview" style="max-width: 300px; border-radius: 5px;" />
          </div>
          <div v-if="form.image_url && !imagePreview" style="margin-top: 10px;">
            <img :src="getImageUrl(form.image_url)" alt="Current" style="max-width: 300px; border-radius: 5px;" />
          </div>
        </div>

        <div class="form-group">
          <label>Instructions</label>
          <textarea
            v-model="form.instructions"
            class="form-control"
            placeholder="Step-by-step instructions..."
            rows="6"
          />
        </div>

        <div class="form-group">
          <label>Ingredients *</label>
          <div v-for="(ingredient, index) in form.ingredients" :key="index" style="display: flex; gap: 10px; margin-bottom: 10px; align-items: flex-end;">
            <div style="flex: 2;">
              <select
                v-model="ingredient.ingredient_id"
                class="form-control"
                required
                @change="updateIngredientName(index)"
              >
                <option value="">Select Ingredient</option>
                <option v-for="ing in ingredients" :key="ing.id" :value="ing.id">
                  {{ ing.name }}
                </option>
              </select>
            </div>
            <div style="flex: 1;">
              <input
                type="number"
                v-model.number="ingredient.measurement"
                class="form-control"
                required
                min="0"
                step="0.01"
                placeholder="Amount"
              />
            </div>
            <div style="flex: 1;">
              <input
                type="text"
                v-model="ingredient.unit"
                class="form-control"
                required
                placeholder="Unit (cup, g, oz, etc.)"
              />
            </div>
            <button
              type="button"
              @click="removeIngredient(index)"
              class="btn btn-danger"
              :disabled="form.ingredients.length === 1"
            >
              Remove
            </button>
          </div>
          <button type="button" @click="addIngredient" class="btn btn-secondary">+ Add Ingredient</button>
        </div>

        <div style="display: flex; gap: 10px; margin-top: 30px;">
          <button type="submit" class="btn btn-primary" :disabled="loading">
            {{ loading ? 'Saving...' : (isEdit ? 'Update Recipe' : 'Create Recipe') }}
          </button>
          <router-link to="/recipes" class="btn btn-secondary">Cancel</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'
import { getImageUrl } from '../utils/images'

export default {
  name: 'RecipeForm',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const isEdit = computed(() => !!route.params.id)
    
    const form = ref({
      name: '',
      description: '',
      instructions: '',
      base_portion: 1,
      image_url: '',
      ingredients: [{ ingredient_id: '', measurement: 0, unit: '' }]
    })

    const ingredients = ref([])
    const imageFile = ref(null)
    const imagePreview = ref(null)
    const loading = ref(false)
    const error = ref('')
    const success = ref('')

    const fetchIngredients = async () => {
      try {
        const response = await api.get('/ingredients')
        ingredients.value = response.data.ingredients
      } catch (err) {
        console.error('Error fetching ingredients:', err)
      }
    }

    const fetchRecipe = async () => {
      try {
        const response = await api.get(`/recipes/${route.params.id}`)
        const recipe = response.data.recipe
        form.value = {
          name: recipe.name,
          description: recipe.description || '',
          instructions: recipe.instructions || '',
          base_portion: recipe.base_portion,
          image_url: recipe.image_url || '',
          ingredients: recipe.ingredients.map(ing => ({
            ingredient_id: ing.ingredient_id,
            measurement: ing.measurement,
            unit: ing.unit
          }))
        }

        if (form.value.ingredients.length === 0) {
          form.value.ingredients = [{ ingredient_id: '', measurement: 0, unit: '' }]
        }
      } catch (err) {
        console.error('Error fetching recipe:', err)
        alert('Failed to load recipe')
        router.push('/recipes')
      }
    }


    const handleImageChange = (e) => {
      const file = e.target.files[0]
      if (file) {
        imageFile.value = file
        const reader = new FileReader()
        reader.onload = (e) => {
          imagePreview.value = e.target.result
        }
        reader.readAsDataURL(file)
      }
    }

    const addIngredient = () => {
      form.value.ingredients.push({ ingredient_id: '', measurement: 0, unit: '' })
    }

    const removeIngredient = (index) => {
      if (form.value.ingredients.length > 1) {
        form.value.ingredients.splice(index, 1)
      }
    }

    const updateIngredientName = (index) => {
      // This can be used to auto-fill unit based on ingredient if needed
    }

    const handleSubmit = async () => {
      error.value = ''
      success.value = ''
      loading.value = true

      try {
        const formData = new FormData()
        formData.append('name', form.value.name)
        formData.append('description', form.value.description)
        formData.append('instructions', form.value.instructions)
        formData.append('base_portion', form.value.base_portion)
        formData.append('ingredients', JSON.stringify(form.value.ingredients))

        if (imageFile.value) {
          formData.append('image', imageFile.value)
        }

        if (isEdit.value) {
          await api.put(`/recipes/${route.params.id}`, formData, {
            headers: {
              'Content-Type': 'multipart/form-data'
            }
          })
          success.value = 'Recipe updated successfully!'
        } else {
          await api.post('/recipes', formData, {
            headers: {
              'Content-Type': 'multipart/form-data'
            }
          })
          success.value = 'Recipe created successfully!'
        }

        setTimeout(() => {
          router.push('/recipes')
        }, 1500)
      } catch (err) {
        error.value = err.response?.data?.message || 'Failed to save recipe'
        console.error('Error saving recipe:', err)
      } finally {
        loading.value = false
      }
    }

    onMounted(async () => {
      await fetchIngredients()
      if (isEdit.value) {
        await fetchRecipe()
      }
    })

    return {
      isEdit,
      form,
      ingredients,
      imagePreview,
      loading,
      error,
      success,
      getImageUrl,
      handleImageChange,
      addIngredient,
      removeIngredient,
      updateIngredientName,
      handleSubmit
    }
  }
}
</script>

