<template>
  <div>
    <div>
      <vxe-switch v-model="showTip"></vxe-switch>
    </div>
    <vxe-tip v-if="showTip" title="标题" status="info" show-icon show-close @close="closeTip">
      监听 close 事件后，通过开关控制显示隐藏
    </vxe-tip>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const showTip = ref(true)

const closeTip = () => {
  showTip.value = false
}
</script>
