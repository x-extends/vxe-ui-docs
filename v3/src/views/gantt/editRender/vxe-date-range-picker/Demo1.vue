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
  startDate: string
  endDate: string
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
        { field: '_startAndEnd', title: '日期范围', width: 320, editRender: { name: 'VxeDateRangePicker', startField: 'startDate', endField: 'endDate', props: { type: 'date', clearable: true } } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', startDate: '', endDate: '', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', startDate: '2025-09-01', endDate: '2025-10-10', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', startDate: '2024-06-06', endDate: '2024-08-06', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }
    return {
      ganttOptions
    }
  }
})
</script>
