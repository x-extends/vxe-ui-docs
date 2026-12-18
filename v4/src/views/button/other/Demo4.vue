<template>
  <div>
    <vxe-button ref="buttonRef" content="焦点按钮"></vxe-button>
    <div style="margin-top: 12px;">
      <vxe-button status="primary" content="聚焦" @click="focusEvent"></vxe-button>
      <vxe-button status="warning" content="失焦" @click="blurEvent"></vxe-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeButtonInstance } from 'vxe-pc-ui'

const buttonRef = ref<VxeButtonInstance>()

const focusEvent = () => {
  const $button = buttonRef.value
  if ($button) {
    $button.focus()
  }
}

const blurEvent = () => {
  const $button = buttonRef.value
  if ($button) {
    $button.blur()
  }
}
</script>
