<template>
  <div>
    <vxe-link href="https://vxeui.com" content="内容111" @click="clickEvent"></vxe-link>
    <vxe-link href="https://vxeui.com" content="内容222" disabled @click="clickEvent"></vxe-link>
  </div>
</template>

<script lang="ts" setup>
import { VxeUI, VxeLinkEvents } from 'vxe-pc-ui'

const clickEvent: VxeLinkEvents.Click = () => {
  VxeUI.modal.message({ content: '点击了链接', status: 'info' })
}
</script>
