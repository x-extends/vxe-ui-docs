<template>
  <div>
    <vxe-timeline :options="dataList" @click="clickEvent"></vxe-timeline>
    <div v-if="clickedText" style="margin-top: 8px;">{{ clickedText }}</div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTimelineDefines } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const dataList = [
      { title: '需求', content: '收集并确认需求' },
      { title: '设计', content: '完成交互与视觉' },
      { title: '开发', content: '编码与联调' }
    ]

    return {
      dataList,
      clickedText: ''
    }
  },
  methods: {
    clickEvent (params: VxeTimelineDefines.ClickEventParams) {
      this.clickedText = `点击了第 ${params.index + 1} 项：${params.option.title}`
    }
  }
})
</script>
