<script setup>
import { ref, onMounted, watch } from 'vue'
import axios from 'axios'

const severityLevels = [
  'Extreme',
  'Severe',
  'Moderate',
  'Minor'
]

const groups = ref([])
const playlists = ref([])
const players = ref([])

const selectedSeverity = ref('')
const selectedGroup = ref('')
const selectedPlaylist = ref('')

onMounted(async () => {
  const groupRes = await axios.get('/api/groups')
  groups.value = groupRes.data
  const playlistRes = await axios.get('/api/playlists')
  playlists.value = playlistRes.data
})

watch(selectedGroup, async (newGroup) => {
  if (newGroup) {
    const res = await axios.get(`/api/group-players/${newGroup}`)
    players.value = res.data
  } else {
    players.value = []
  }
})

const submitTrigger = async () => {
  await axios.post('/api/triggers', {
    severity: selectedSeverity.value,
    group_name: selectedGroup.value,
    playlist: selectedPlaylist.value
  })
  alert('Trigger saved successfully')
}
</script>

<template>
  <div class="bg-white p-6 rounded-xl shadow max-w-4xl mx-auto">
    <h2 class="text-xl font-bold mb-4">Create Trigger</h2>
    <form @submit.prevent="submitTrigger" class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label class="block font-medium mb-1">Severity</label>
        <select v-model="selectedSeverity" class="w-full border p-2 rounded">
          <option value="">Select Severity</option>
          <option v-for="level in severityLevels" :key="level" :value="level">
            {{ level }}
          </option>
        </select>
      </div>

      <div>
        <label class="block font-medium mb-1">Group</label>
        <select v-model="selectedGroup" class="w-full border p-2 rounded">
          <option value="">Select Group</option>
          <option v-for="group in groups" :key="group" :value="group">
            {{ group }}
          </option>
        </select>
      </div>

      <div>
        <label class="block font-medium mb-1">Playlist</label>
        <select v-model="selectedPlaylist" class="w-full border p-2 rounded">
          <option value="">Select Playlist</option>
          <option v-for="playlist in playlists" :key="playlist" :value="playlist">
            {{ playlist }}
          </option>
        </select>
      </div>

      <div class="md:col-span-3 text-right">
        <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Save Trigger
        </button>
      </div>
    </form>

    <div v-if="players.length > 0" class="mt-8">
      <h3 class="text-lg font-semibold mb-2">Players in Group: {{ selectedGroup }}</h3>
      <table class="w-full border mt-2">
        <thead>
          <tr class="bg-gray-200">
            <th class="p-2 border">Player Name</th>
            <th class="p-2 border">Player ID</th>
            <th class="p-2 border">Current Playlist</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="player in players" :key="player.id">
            <td class="p-2 border">{{ player.name }}</td>
            <td class="p-2 border">{{ player.id }}</td>
            <td class="p-2 border">{{ player.playlist }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
select {
  background-color: white;
}
</style>
