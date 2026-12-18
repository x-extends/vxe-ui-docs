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
  title: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      showFooter: true,
      showFooterOverflow: false,
      footerCellConfig: {
        height: 80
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
      columns: [
        { type: 'seq', field: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 73 },
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 76 },
        { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 70 },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 91 }
      ],
      footerData: [
        { seq: '??', title: '4 ???', start: '-', end: '-' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
