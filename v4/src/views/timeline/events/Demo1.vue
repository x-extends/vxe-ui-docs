<template>
  <div>
    <vxe-timeline :options="dataList" @click="clickEvent"></vxe-timeline>
    <div v-if="clickedText" style="margin-top: 8px;">{{ clickedText }}</div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeTimelineEvents } from 'vxe-pc-ui'

const dataList = ref([
  { title: '需求', content: '收集并确认需求' },
  { title: '设计', content: '完成交互与视觉' },
  { title: '开发', content: '编码与联调' }
])
const clickedText = ref('')

const clickEvent: VxeTimelineEvents.Click = ({ option, index }) => {
  clickedText.value = `点击了第 ${index + 1} 项：${option.title}`
}
</script>
