<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  name: string
  start: string
  end: string
  progress: number
}

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  border: true,
  columns: [
    { field: 'name', title: '任务名称' },
    { field: 'start', title: '开始时间', width: 100 },
    { field: 'end', title: '结束时间', width: 100 }
  ],
  data: [
    { id: 10001, name: '需求确认', start: '2024-03-01', end: '2024-03-04', progress: 100 },
    { id: 10002, name: '方案设计', start: '2024-03-04', end: '2024-03-08', progress: 80 },
    { id: 10003, name: '前端实现', start: '2024-03-08', end: '2024-03-18', progress: 45 },
    { id: 10004, name: '后端实现', start: '2024-03-10', end: '2024-03-20', progress: 60 },
    { id: 10005, name: '联调测试', start: '2024-03-18', end: '2024-03-25', progress: 20 }
  ]
})
</script>
