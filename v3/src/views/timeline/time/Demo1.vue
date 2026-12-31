<template>
  <div>
    <vxe-timeline :options="dataList" style="margin-bottom: 16px;"></vxe-timeline>
    <vxe-timeline :options="dataList">
      <template #time="{ item }">
        <div>{{ item.timeText }}</div>
      </template>
    </vxe-timeline>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    const dataList = [
      { title: '需求', content: '收集并确认需求', time: '2024-05-01', timeText: '05-01' },
      { title: '设计', content: '完成交互与视觉', time: '2024-05-03', timeText: '05-03' },
      { title: '开发', content: '编码与联调', time: '2024-05-06', timeText: '05-06' },
      { title: '上线', content: '发布正式版本', time: '2024-05-10', timeText: '05-10' }
    ]

    return {
      dataList
    }
  }
})
</script>
