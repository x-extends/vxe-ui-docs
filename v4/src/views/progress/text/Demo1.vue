<template>
  <div>
    <vxe-progress v-model="val1"></vxe-progress>
    <br />
    <vxe-progress v-model="val2" :show-text="false"></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(40)
const val2 = ref(60)
</script>
