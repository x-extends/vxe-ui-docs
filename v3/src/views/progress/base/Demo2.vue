<template>
  <div>
    <vxe-progress v-model="val1" @click="clickEvent"></vxe-progress>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeProgressDefines } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    return {
      val1: 40
    }
  },
  methods: {
    clickEvent (params: VxeProgressDefines.ClickEventParams) {
      VxeUI.modal.message({ content: `当前进度：${params.percentage}%`, status: 'info' })
    }
  }
})
</script>
