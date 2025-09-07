<script setup>
import TriggerDeploy from './components/TriggerDeploy.vue'
import GroupPlayers from './components/GroupPlayers.vue'
</script>

<template>
  <main class="min-h-screen bg-gray-100 text-gray-800 p-6 space-y-8">
    <h1 class="text-3xl font-bold mb-6 text-center">PiSignage CAP Trigger Panel</h1>
    
    <!-- Trigger Deploy Section -->
    <section class="bg-white p-4 rounded-xl shadow-md">
      <h2 class="text-xl font-semibold mb-4">Deploy Trigger</h2>
      <TriggerDeploy />
    </section>

    <!-- Group Players Table -->
    <section class="bg-white p-4 rounded-xl shadow-md">
      <h2 class="text-xl font-semibold mb-4">Group Players</h2>
      <GroupPlayers />
    </section>
  </main>
</template>

<style>
body {
  font-family: system-ui, sans-serif;
}
</style>
