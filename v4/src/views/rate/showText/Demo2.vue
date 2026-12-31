<template>
  <div>
    <vxe-rate v-model="val2" show-text :format-method="formatMethod"></vxe-rate>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val2 = ref(4)

const formatMethod = ({ value }: { value: number }) => `${value} 分`
</script>
