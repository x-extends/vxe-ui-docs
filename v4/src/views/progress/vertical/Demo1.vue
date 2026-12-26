<template>
  <div>
    <vxe-progress v-model="val1" vertical :width="160"></vxe-progress>
    <vxe-progress v-model="val2" vertical :width="160" striped animated></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(45)
const val2 = ref(65)
</script>
