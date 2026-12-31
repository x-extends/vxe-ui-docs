<template>
  <div>
    <vxe-notice-bar v-if="visible" show-close content="点击右侧关闭按钮可关闭通知栏并触发 close 事件。" @close="closeEvent"></vxe-notice-bar>
    <div v-else>通知栏已关闭</div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const visible = ref(true)

const closeEvent = () => {
  visible.value = false
}
</script>
