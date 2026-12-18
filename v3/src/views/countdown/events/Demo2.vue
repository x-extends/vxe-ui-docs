<template>
  <div>
    <vxe-countdown v-model="val1" @start="startEvent" @end="endEvent"></vxe-countdown>
    <div style="margin-top: 16px;">
      <vxe-button @click="resetCountdown">重置倒计时</vxe-button>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    return {
      val1: 5000
    }
  },
  methods: {
    startEvent () {
      VxeUI.modal.message({ content: '倒计时开始', status: 'info' })
    },
    endEvent () {
      VxeUI.modal.message({ content: '倒计时结束', status: 'success' })
    },
    resetCountdown () {
      this.val1 = 5000
    }
  }
})
</script>
