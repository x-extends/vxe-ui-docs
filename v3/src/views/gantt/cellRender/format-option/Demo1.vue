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
  status: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const statusCellRender: VxeColumnPropTypes.CellRender = {
      name: 'FormatSelect',
      options: [
        { label: '未开始', value: '0' },
        { label: '进行中', value: '1' }
      ]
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
        { field: 'status', title: '状态', width: 160, cellRender: statusCellRender }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', status: '0' },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', status: '1' },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', status: '0' },
        { id: 10004, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', status: '1' },
        { id: 10005, title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', status: '0' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
