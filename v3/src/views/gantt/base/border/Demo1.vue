<template>
  <div>
    <vxe-radio-group v-model="ganttOptions.border">
      <vxe-radio-button checked-value="default" content="显示默认边框"></vxe-radio-button>
      <vxe-radio-button checked-value="full" content="显示完整边框"></vxe-radio-button>
      <vxe-radio-button checked-value="outer" content="显示外边框"></vxe-radio-button>
      <vxe-radio-button checked-value="inner" content="显示内边框"></vxe-radio-button>
      <vxe-radio-button checked-value="none" content="隐藏边框"></vxe-radio-button>
    </vxe-radio-group>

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
      border: 'default',
      columns: [
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '需求确认', start: '2024-03-01', end: '2024-03-04', progress: 100 },
        { id: 10002, title: '方案设计', start: '2024-03-04', end: '2024-03-08', progress: 80 },
        { id: 10003, title: '前端实现', start: '2024-03-08', end: '2024-03-18', progress: 45 },
        { id: 10004, title: '后端实现', start: '2024-03-10', end: '2024-03-20', progress: 60 },
        { id: 10005, title: '联调测试', start: '2024-03-18', end: '2024-03-25', progress: 20 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
