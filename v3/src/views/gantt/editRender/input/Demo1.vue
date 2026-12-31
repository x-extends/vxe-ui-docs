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
  time: string
  month: string
  week: string
  color: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const titleEditRender: VxeColumnPropTypes.EditRender<RowVO> = {
      name: 'input',
      events: {
        input (cellParams, event: InputEvent) {
          const { row, column } = cellParams
          const inputEl = event.currentTarget as HTMLInputElement
          console.log('input', row, column.field, 'value=', inputEl.value)
        }
      }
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
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200, editRender: titleEditRender },
        { field: 'date', title: '日期', width: 200, editRender: { name: 'input', attrs: { type: 'date' } } },
        { field: 'month', title: '月份', width: 200, editRender: { name: 'input', attrs: { type: 'month' } } },
        { field: 'week', title: '周', width: 200, editRender: { name: 'input', attrs: { type: 'week' } } },
        { field: 'time', title: '时间', width: 200, editRender: { name: 'input', attrs: { type: 'time' } } },
        { field: 'color', title: '颜色', width: 200, editRender: { name: 'input', attrs: { type: 'color' } } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', date: '', time: '', month: '', week: '', color: '', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', date: '', time: '', month: '', week: '', color: '', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', date: '2024-06-06', time: '10:30', month: '2024-06', week: '', color: '#571414', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
