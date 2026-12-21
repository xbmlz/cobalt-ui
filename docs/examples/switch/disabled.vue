<script setup lang="ts">
import { Switch } from '@ud-ui/vue'
import { ref } from 'vue'

const on = ref(true)
</script>

<template>
  <div class="ud-demo-row">
    <Switch disabled />
    <Switch v-model="on" disabled />
  </div>
</template>
