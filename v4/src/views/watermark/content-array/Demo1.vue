<template>
  <div style="position: relative;height: 400px;">
    <vxe-watermark :content="watermarkContent"></vxe-watermark>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeWatermarkPropTypes } from 'vxe-pc-ui'

const watermarkContent = ref<VxeWatermarkPropTypes.Content>([
  { textContent: 'Vxe UI' },
  { textContent: '企业级组件库' }
])
</script>
