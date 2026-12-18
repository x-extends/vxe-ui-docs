<template>
  <div>
    <vxe-tag content="点击标签" @click="clickEvent"></vxe-tag>
    <span style="margin-left: 12px;">{{ statusText }}</span>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const statusText = ref('')

const clickEvent = () => {
  statusText.value = '点击了标签'
}
</script>
