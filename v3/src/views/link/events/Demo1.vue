<template>
  <div>
    <vxe-link href="https://vxeui.com" content="内容111" @click="clickEvent"></vxe-link>
    <vxe-link href="https://vxeui.com" content="内容222" disabled @click="clickEvent"></vxe-link>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'

export default Vue.extend({
  methods: {
    clickEvent () {
      VxeUI.modal.message({ content: '点击了链接', status: 'info' })
    }
  }
})
</script>
