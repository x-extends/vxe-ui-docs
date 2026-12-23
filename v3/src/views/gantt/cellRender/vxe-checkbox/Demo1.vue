<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  checked1: boolean
  checked2: boolean
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const hc1CellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeCheckbox',
      events: {
        change (cellParams, eventParams) {
          const { row, column } = cellParams
          console.log('change1', row, column.field, eventParams.value)
        }
      }
    }

    const hc2CellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeCheckbox',
      events: {
        change (cellParams, eventParams) {
          const { row, column } = cellParams
          console.log('change2', row, column.field, eventParams.value)
        }
      }
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskConfig: {
        titleField: 'name'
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
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'checked1', title: '复选框1', width: 100, cellRender: hc1CellRender },
        { field: 'checked2', title: '复选框2', width: 100, cellRender: hc2CellRender }
      ],
      data: [
        { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师', checked1: false, checked2: false },
        { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '测试工程师', checked1: true, checked2: false },
        { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '产品经理', checked1: false, checked2: true }
      ]
    }

    return {
      ganttOptions,
      hc1CellRender,
      hc2CellRender
    }
  }
})
</script>
