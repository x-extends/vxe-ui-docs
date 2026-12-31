<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  date: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const dateFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeDatePicker'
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
      height: 400,
      columns: [
        { field: 'id', title: 'ID' },
        { field: 'title', title: '任务名称' },
        { field: 'date', title: '日期', filters: [{ data: '' }], filterRender: dateFilterRender }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', date: '2024-10-01', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', date: '2024-08-12', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', date: '2024-10-07', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', date: '2024-11-05', start: '2024-03-01', end: '2024-03-05', progress: 90 }
      ]
    }

    return {
      ganttOptions,
      dateFilterRender
    }
  }
})
</script>
