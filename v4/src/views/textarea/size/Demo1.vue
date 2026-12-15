<template>
  <div>
    <vxe-textarea v-model="val1" size="xlarge" placeholder="特大尺寸"></vxe-textarea>
    <vxe-textarea v-model="val2" size="large" placeholder="大型尺寸"></vxe-textarea>
    <vxe-textarea v-model="val3" placeholder="默认尺寸"></vxe-textarea>
    <vxe-textarea v-model="val4" size="medium" placeholder="中等尺寸"></vxe-textarea>
    <vxe-textarea v-model="val5" size="small" placeholder="小型尺寸"></vxe-textarea>
    <vxe-textarea v-model="val6" size="mini" placeholder="超小尺寸"></vxe-textarea>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本')
const val2 = ref('这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本')
const val3 = ref('这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本')
const val4 = ref('这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本')
const val5 = ref('这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本')
const val6 = ref('这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本这是一段多行文本')
</script>
