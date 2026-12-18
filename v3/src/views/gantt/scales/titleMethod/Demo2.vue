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
      showOverflow: true,
      cellConfig: {
        height: 80
      },
      taskBarConfig: {
        showProgress: true,
        showContent: true,
        barStyle: {
          round: true,
          bgColor: '#f56565',
          completedBgColor: '#65c16f'
        }
      },
      taskViewConfig: {
        scales: [
          { type: 'year' },
          {
            type: 'date',
            step: 3,
            titleMethod ({ startDateObj, endDateObj }) {
              return `${startDateObj.M}月${startDateObj.d}日~${endDateObj.M}月${endDateObj.d}日`
            }
          }
        ],
        tableStyle: {
          width: 320
        },
        viewStyle: {
          cellWidth: 140
        }
      },
      columns: [
        { type: 'seq', field: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 140 },
        { field: 'start', title: '开始时间', width: 160 },
        { field: 'end', title: '结束时间', width: 160 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01 08:00:00', end: '2024-03-04 12:30:00', progress: 88 },
        { id: 10002, title: '需求确认', start: '2024-03-03 09:30:00', end: '2024-03-08 14:00:00', progress: 74 },
        { id: 10003, title: '方案设计', start: '2024-03-03 06:30:20', end: '2024-03-11 09:30:40', progress: 97 },
        { id: 10004, title: '方案评审', start: '2024-03-05 12:30:00', end: '2024-03-11 18:30:00', progress: 81 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
