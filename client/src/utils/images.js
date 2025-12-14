// Utility function to get full image URL
export function getImageUrl(imagePath) {
  if (!imagePath) {
    return null
  }
  
  // If it's already a full URL, return as is
  if (imagePath.startsWith('http')) {
    return imagePath
  }
  
  // Get API base URL from environment or default
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'
  const baseUrl = apiUrl.replace('/api', '')
  
  // Return full URL
  return `${baseUrl}${imagePath}`
}


