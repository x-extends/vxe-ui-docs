<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="tsx">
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
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      columns: [
        { type: 'seq', width: 70 },
        {
          field: 'title',
          title: '任务名称',
          width: 200,
          slots: {
            header ({ column }) {
              return <span style="color: red;">{ column.title }</span>
            }
          }
        },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 98 },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 82 },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 74 },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 87 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 96 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
