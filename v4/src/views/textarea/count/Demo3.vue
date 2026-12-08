<template>
  <div>
    位置：<vxe-radio-group v-model="countPosition">
      <vxe-radio-button checked-value="inside-top" content="inside-top"></vxe-radio-button>
      <vxe-radio-button checked-value="inside-bottom" content="inside-bottom"></vxe-radio-button>
      <vxe-radio-button checked-value="outside-top" content="outside-top"></vxe-radio-button>
      <vxe-radio-button checked-value="outside-bottom" content="outside-bottom"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-textarea v-model="val1" placeholder="字数统计" max-length="500" :count-position="countPosition" show-word-count></vxe-textarea>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import type { VxeTextareaPropTypes } from 'vxe-pc-ui'

const val1 = ref('这是一段多行文本\n这是一段多行文本\n这是一段多行文本\n这是一段多行文本\n这是一段多行文本')

const countPosition = ref< VxeTextareaPropTypes.CountPosition>('outside-bottom')
</script>
