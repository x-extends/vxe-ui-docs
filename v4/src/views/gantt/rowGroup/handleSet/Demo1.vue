<template>
  <div>
    <p>
      <vxe-button status="primary" @click="handleRowGroup(['start'])">设置start分组</vxe-button>
      <vxe-button status="primary" @click="handleRowGroup(['title', 'start'])">设置title,start分组</vxe-button>
      <vxe-button @click="cancelRowGroup()">取消分组</vxe-button>
    </p>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

const ganttRef = ref<VxeGanttInstance<RowVO>>()

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  height: 500,
  showOverflow: true,
  aggregateConfig: {},
  taskBarConfig: {
    showProgress: true,
    showContent: true
  },
  taskViewConfig: {
    tableStyle: {
      width: 480
    }
  },
  columns: [
    { field: 'title', title: '任务名称', rowGroupNode: true },
    { field: 'start', title: '开始时间', width: 100 },
    { field: 'end', title: '结束时间', width: 100 }
  ],
  data: [
    { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 71 },
    { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 91 },
    { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 98 },
    { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 98 },
    { id: 10005, title: '需求确认', start: '2024-03-03', end: '2024-03-15', progress: 97 },
    { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 98 },
    { id: 10007, title: '项目立项', start: '2024-03-15', end: '2024-03-24', progress: 82 },
    { id: 10008, title: '方案评审', start: '2024-03-05', end: '2024-03-29', progress: 73 },
    { id: 10009, title: '方案设计', start: '2024-03-19', end: '2024-03-20', progress: 88 },
    { id: 10010, title: '方案设计', start: '2024-03-03', end: '2024-03-20', progress: 93 }
  ]
})

const handleRowGroup = (fields: string[]) => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.setRowGroups(fields)
  }
}

const cancelRowGroup = () => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.clearRowGroups()
  }
}
</script>
