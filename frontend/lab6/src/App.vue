<script setup>
import { ref } from 'vue';

const userName = ref(''); // New field for Name
const mood = ref('');
const responseMsg = ref('');
const isLoading = ref(false);

const submitMood = async () => {
  if (!userName.value || !mood.value) {
    return alert("Please enter both your name and how you feel!");
  }
  
  isLoading.value = true;
  // Make sure to set VITE_API_URL in Render Environment Variables
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  
  try {
    const res = await fetch(`${API_URL}/api/moods`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
          user_name: userName.value, // Sending name to backend
          user_mood: mood.value, 
          ai_response: `AI says: Hey ${userName.value}, stay positive!` 
      })
    });
    const data = await res.json();
    responseMsg.value = data.message;
    
    // Clear fields after success
    mood.value = '';
    userName.value = ''; 
  } catch (error) {
    responseMsg.value = "Error connecting to server. Check your backend URL.";
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="container">
    <div class="mood-card">
      <div class="icon">✨</div>
      <h1>Daily Mood Tracker</h1>
      <p class="subtitle">Tell us your name and how you feel today.</p>

      <div class="input-group">
        <input 
          v-model="userName" 
          placeholder="What's your name?" 
          class="name-input"
        />
        
        <input 
          v-model="mood" 
          placeholder="How are you feeling?" 
          @keyup.enter="submitMood"
        />

        <button @click="submitMood" :disabled="isLoading">
          {{ isLoading ? 'Saving to Cloud...' : 'Save to Aiven' }}
        </button>
      </div>

      <transition name="fade">
        <p v-if="responseMsg" class="response">{{ responseMsg }}</p>
      </transition>
    </div>
  </div>
</template>

<style>
/* Global Styles */
body {
  margin: 0;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2d3436;
}

.container {
  width: 100%;
  padding: 20px;
  display: flex;
  justify-content: center;
}

.mood-card {
  background: white;
  padding: 40px;
  border-radius: 24px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);
  width: 100%;
  max-width: 450px;
  text-align: center;
}

.icon {
  font-size: 50px;
  margin-bottom: 10px;
}

h1 {
  margin: 0;
  font-size: 28px;
  font-weight: 800;
  color: #1a1a1a;
}

.subtitle {
  color: #636e72;
  margin-bottom: 30px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 15px; /* Added more space between inputs */
}

input {
  padding: 15px;
  border: 2px solid #dfe6e9;
  border-radius: 12px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  outline: none;
}

input:focus {
  border-color: #667eea;
}

/* Subtle style difference for Name input */
.name-input {
  background-color: #f8f9fa;
}

button {
  padding: 15px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, background 0.3s;
  margin-top: 10px;
}

button:hover:not(:disabled) {
  background: #5a6fd6;
  transform: translateY(-2px);
}

button:disabled {
  background: #b2bec3;
  cursor: not-allowed;
}

.response {
  margin-top: 25px;
  padding: 12px;
  background: #f0f3ff;
  border-radius: 8px;
  color: #4834d4;
  font-weight: 500;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>