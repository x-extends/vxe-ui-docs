<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  date: string
  time: string
  year: string
  quarter: string
  month: string
  week: string
  datetime: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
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
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 180, editRender: { name: 'VxeInput' } },
        { field: 'year', title: '年份', width: 180, editRender: { name: 'VxeDatePicker', props: { type: 'year' } } },
        { field: 'quarter', title: '季度', width: 180, editRender: { name: 'VxeDatePicker', props: { type: 'quarter' } } },
        { field: 'month', title: '月份', width: 180, editRender: { name: 'VxeDatePicker', props: { type: 'month' } } },
        { field: 'week', title: '周', width: 180, editRender: { name: 'VxeDatePicker', props: { type: 'week' } } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', date: '', time: '', year: '', quarter: '', month: '', week: '', datetime: '', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', date: '', time: '', year: '', quarter: '', month: '', week: '', datetime: '', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', date: '2024-06-06', time: '10:30', year: '2024', quarter: '2024-01-01', month: '2024-06', week: '2024-06-03', datetime: '2024-06-06 10:30:45', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }
    return {
      ganttOptions
    }
  }
})
</script>
