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
  name: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      taskViewConfig: {
        tableStyle: {
          border: true
        },
        viewStyle: {
          border: 'inner'
        }
      },
      columns: [
        { field: 'name', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10002, name: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 95 },
        { id: 10004, name: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 83 },
        { id: 10006, name: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 96 },
        { id: 10007, name: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 85 },
        { id: 10008, name: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 100 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
