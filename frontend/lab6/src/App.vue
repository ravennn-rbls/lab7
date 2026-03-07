<script setup>
import { ref } from 'vue';

const mood = ref('');
const responseMsg = ref('');

const submitMood = async () => {
  // Replace with your Render Backend URL later
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  
  const res = await fetch(`${API_URL}/api/moods`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
        user_mood: mood.value, 
        ai_response: "AI says: Stay positive!" 
    })
  });
  const data = await res.json();
  responseMsg.value = data.message;
};
</script>

<template>
  <h1>How are you?</h1>
  <input v-model="mood" placeholder="Enter mood" />
  <button @click="submitMood">Save to Aiven</button>
  <p>{{ responseMsg }}</p>
</template>