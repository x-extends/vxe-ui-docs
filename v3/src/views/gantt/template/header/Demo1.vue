<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #title_name="{ column }">
        <span style="color: red;">{{ column.title }}</span>
      </template>
    </vxe-gantt>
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
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', width: 200, slots: { header: 'title_name' } },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 82 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 84 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 85 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 82 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 73 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
