<template>
  <div class="p-4">
    <el-card>
      <h2 class="text-xl font-bold mb-4">🎮 Players by Group</h2>

      <el-select
        v-model="selectedGroup"
        placeholder="Select a group"
        @change="fetchPlayers"
        style="width: 300px"
        clearable
      >
        <el-option
          v-for="group in groups"
          :key="group"
          :label="group"
          :value="group"
        />
      </el-select>

      <el-table
        v-if="players.length > 0"
        :data="players"
        style="width: 100%; margin-top: 20px"
        stripe
        border
      >
        <el-table-column prop="name" label="Player Name" />
        <el-table-column prop="id" label="Player ID" />
        <el-table-column prop="ip" label="IP Address" />
        <el-table-column prop="playlist" label="Current Playlist" />
      </el-table>

      <div v-else class="mt-4 text-gray-500">No players found for selected group.</div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const selectedGroup = ref('')
const groups = ref([])
const players = ref([])

const fetchGroups = async () => {
  const res = await axios.get('/api/groups')
  groups.value = res.data
}

const fetchPlayers = async () => {
  if (!selectedGroup.value) return
  try {
    const res = await axios.get(`/api/group-players/${selectedGroup.value}`)
    players.value = res.data
  } catch (err) {
    console.error('Error fetching players:', err)
    players.value = []
  }
}

onMounted(fetchGroups)
</script>
