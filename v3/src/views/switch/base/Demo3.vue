<template>
  <div>
    <vxe-switch v-model="val1" @change="changeEvent"></vxe-switch>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeSwitchDefines } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    return {
      val1: true
    }
  },
  methods: {
    changeEvent (params: VxeSwitchDefines.ChangeEventParams & { value: string | number | boolean }) {
      VxeUI.modal.message({ content: `开关状态：${params.value}`, status: 'info' })
    }
  }
})
</script>
