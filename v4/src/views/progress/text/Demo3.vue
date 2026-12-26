<template>
  <div>
    <vxe-progress v-model="val1" :format-method="formatMethod"></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(65)

const formatMethod = ({ percentage }: { percentage: number }) => `进度 ${percentage}%`
</script>
