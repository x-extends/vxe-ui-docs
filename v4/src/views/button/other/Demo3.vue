<template>
  <div>
    <vxe-button content="鼠标移入移出" @mouseenter="mouseenterEvent" @mouseleave="mouseleaveEvent"></vxe-button>
    <span style="margin-left: 12px;">{{ statusText }}</span>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const statusText = ref('')

const mouseenterEvent = () => {
  statusText.value = '鼠标移入了按钮'
}

const mouseleaveEvent = () => {
  statusText.value = '鼠标移出了按钮'
}
</script>
