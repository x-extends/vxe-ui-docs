<template>
  <div>
    <vxe-timeline :options="dataList"></vxe-timeline>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const dataList = ref([
  { title: '需求', content: '收集并确认需求', status: 'primary' },
  { title: '设计', content: '完成交互与视觉', status: 'success' },
  { title: '开发', content: '编码与联调', status: 'info' },
  { title: '测试', content: '功能与回归测试', status: 'warning' },
  { title: '上线', content: '发布正式版本', status: 'error' }
])
</script>
