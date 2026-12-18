<template>
  <div>
    <vxe-countdown v-model="val1" @start="startEvent" @end="endEvent"></vxe-countdown>
    <div style="margin-top: 16px;">
      <vxe-button @click="resetCountdown">重置倒计时</vxe-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeUI } from 'vxe-pc-ui'

const val1 = ref(5000)

const startEvent = () => {
  VxeUI.modal.message({ content: '倒计时开始', status: 'info' })
}
const endEvent = () => {
  VxeUI.modal.message({ content: '倒计时结束', status: 'success' })
}
const resetCountdown = () => {
  val1.value = 5000
}
</script>
