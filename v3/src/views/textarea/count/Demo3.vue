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

<script lang="ts">
import Vue from 'vue'
import { VxeTextareaPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const countPosition: VxeTextareaPropTypes.CountPosition = 'outside-bottom'

    return {
      val1: '这是一段多行文本\n这是一段多行文本\n这是一段多行文本\n这是一段多行文本\n这是一段多行文本',
      countPosition
    }
  }
})
</script>
