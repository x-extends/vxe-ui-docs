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
  name: string
  role: string
  startDate: string
  endDate: string
  address: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskConfig: {
        titleField: 'name'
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
        { field: 'name', title: '姓名', minWidth: 180, editRender: { name: 'VxeInput' } },
        { field: '_startAndEnd', title: '日期范围', width: 320, editRender: { name: 'VxeDateRangePicker', startField: 'startDate', endField: 'endDate', props: { type: 'date', clearable: true } } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', startDate: '', endDate: '', address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, name: '李四2', role: '测试工程师', startDate: '2025-09-01', endDate: '2025-10-10', address: '广州市天河区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, name: '王五3', role: '产品经理', startDate: '2024-06-06', endDate: '2024-08-06', address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }
    return {
      ganttOptions
    }
  }
})
</script>
