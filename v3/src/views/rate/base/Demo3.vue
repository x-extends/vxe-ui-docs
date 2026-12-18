<template>
  <div>
    <vxe-rate v-model="val1" @change="changeEvent"></vxe-rate>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeRateDefines } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    return {
      val1: 2
    }
  },
  methods: {
    changeEvent (params: VxeRateDefines.RateEventParams & { value: number }) {
      VxeUI.modal.message({ content: `当前评分：${params.value}`, status: 'info' })
    }
  }
})
</script>
