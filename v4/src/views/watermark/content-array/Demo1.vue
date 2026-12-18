<template>
  <div style="position: relative;height: 400px;">
    <vxe-watermark :content="watermarkContent"></vxe-watermark>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { VxeWatermarkPropTypes } from 'vxe-pc-ui'

const watermarkContent = reactive<VxeWatermarkPropTypes.Content[]>([
  { textContent: 'Vxe UI' },
  { textContent: '企业级组件库' }
])
</script>
