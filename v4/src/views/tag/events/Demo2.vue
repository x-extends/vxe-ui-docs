<template>
  <div>
    <vxe-tag content="双击标签" @dblclick="dblclickEvent"></vxe-tag>
    <span style="margin-left: 12px;">{{ statusText }}</span>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const statusText = ref('')

const dblclickEvent = () => {
  statusText.value = '双击了标签'
}
</script>
