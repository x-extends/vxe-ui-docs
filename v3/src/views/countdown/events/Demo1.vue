<template>
  <div>
    <vxe-countdown v-model="val1" @start="startEvent" @end="endEvent"></vxe-countdown>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    return {
      val1: 10000
    }
  },
  methods: {
    startEvent () {
      VxeUI.modal.message({ content: '倒计时开始', status: 'info' })
    },
    endEvent () {
      VxeUI.modal.message({ content: '倒计时结束', status: 'success' })
    }
  }
})
</script>
