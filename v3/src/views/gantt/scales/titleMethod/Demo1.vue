<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskViewConfig: {
        scales: [
          {
            type: 'month',
            titleMethod ({ dateObj }) {
              return `自定义内容：第${dateObj.M}月份`
            }
          },
          { type: 'date' }
        ]
      },
      columns: [
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 90 },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 82 },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 70 },
        { id: 10007, title: '后端实现', start: '2024-04-15', end: '2024-04-24', progress: 97 },
        { id: 10008, title: '接口联调', start: '2024-04-20', end: '2024-04-29', progress: 98 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
