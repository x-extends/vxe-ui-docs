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
  num: number | null
  float: number | null
  integer: number | null
  money: number | null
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
        { field: 'num', title: '预估工时', width: 180, editRender: { name: 'VxeNumberInput' } },
        { field: 'integer', title: '整数', width: 180, editRender: { name: 'VxeNumberInput', props: { type: 'integer' } } },
        { field: 'float', title: '小数', width: 180, editRender: { name: 'VxeNumberInput', props: { type: 'float' } } },
        { field: 'money', title: '金额', align: 'right', width: 180, editRender: { name: 'VxeNumberInput', props: { type: 'amount', align: 'right', showCurrency: true } } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', num: null, integer: null, float: null, money: 10000, start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', num: 22, integer: 23, float: 22.35, money: null, start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', num: 32, integer: null, float: null, money: null, start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
