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
  responsibleBy: string
  flag1: boolean
  flag2: boolean
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const flag1CellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeSwitch',
      props: {
        disabled: true
      }
    }

    const flag2CellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeSwitch',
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
        { field: 'flag1', title: '只读', width: 120, cellRender: flag1CellRender },
        { field: 'flag2', title: '可编辑', width: 120, cellRender: flag2CellRender }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', flag1: false, flag2: false },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', flag1: true, flag2: true },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', flag1: false, flag2: false }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
