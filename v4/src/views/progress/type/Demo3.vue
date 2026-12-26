<template>
  <div>
    <vxe-progress v-model="val1" type="dashboard"></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(75)
</script>
