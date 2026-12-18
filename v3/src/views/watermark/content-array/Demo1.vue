<template>
  <div style="position: relative;height: 400px;">
    <vxe-watermark :content="watermarkContent"></vxe-watermark>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeWatermarkPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const watermarkContent: VxeWatermarkPropTypes.Content[] = [
      { textContent: 'Vxe UI' },
      { textContent: '企业级组件库' }
    ]

    return {
      watermarkContent
    }
  }
})
</script>
