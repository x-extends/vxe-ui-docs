<template>
  <div>
    <vxe-button status="primary" @click="clickEvent">点击遮罩不关闭的预览</vxe-button>
  </div>
</template>

<script lang="ts" setup>
import { VxeUI } from 'vxe-pc-ui'

const clickEvent = () => {
  VxeUI.previewImage({
    activeIndex: 1,
    urlList: [
      'https://vxeui.com/resource/img/fj573.jpeg',
      'https://vxeui.com/resource/img/fj562.png',
      'https://vxeui.com/resource/img/fj187.jpg'
    ],
    maskClosable: false
  })
}
</script>
