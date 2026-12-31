<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  responsibleBy: string
  checked1: boolean
  checked2: boolean
  start: string
  end: string
  progress: number
  title: string
}

const hc1CellRender = reactive<VxeColumnPropTypes.CellRender>({
  name: 'VxeCheckbox',
  events: {
    change (cellParams, eventParams) {
      const { row, column } = cellParams
      console.log('change1', row, column.field, eventParams.value)
    }
  }
})

const hc2CellRender = reactive<VxeColumnPropTypes.CellRender>({
  name: 'VxeCheckbox',
  events: {
    change (cellParams, eventParams) {
      const { row, column } = cellParams
      console.log('change2', row, column.field, eventParams.value)
    }
  }
})

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  border: true,
  taskConfig: {
    titleField: 'title'
  },
  taskBarConfig: {
    showProgress: true,
    showContent: true
  },
  taskViewConfig: {
    tableStyle: {
      width: 480
    }
  },
  rowConfig: {
    keyField: 'id'
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'title', title: '任务名称', minWidth: 200 },
    { field: 'checked1', title: '复选框1', width: 100, cellRender: hc1CellRender },
    { field: 'checked2', title: '复选框2', width: 100, cellRender: hc2CellRender }
  ],
  data: [
    { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', checked1: false, checked2: false },
    { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', checked1: true, checked2: false },
    { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', checked1: false, checked2: true }
  ]
})
</script>
