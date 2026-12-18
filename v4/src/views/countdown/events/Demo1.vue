<template>
  <div>
    <vxe-countdown v-model="val1" @start="startEvent" @end="endEvent"></vxe-countdown>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeUI } from 'vxe-pc-ui'

const val1 = ref(10000)

const startEvent = () => {
  VxeUI.modal.message({ content: '倒计时开始', status: 'info' })
}
const endEvent = () => {
  VxeUI.modal.message({ content: '倒计时结束', status: 'success' })
}
</script>
