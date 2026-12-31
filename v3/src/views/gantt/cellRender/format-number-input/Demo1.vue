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
  num1: number | null
  num2: number | null
  num3: number | null
  num4: number | null
  num5: number | null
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
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'num1', title: '数值', cellRender: { name: 'FormatNumberInput' } },
        { field: 'num2', title: '数值（负数标红）', cellRender: { name: 'FormatNumberInput', showNegativeStatus: true } },
        { field: 'num5', title: '小数', cellRender: { name: 'FormatNumberInput', props: { type: 'float', digits: 3 } } },
        { field: 'num3', title: '货币', align: 'right', cellRender: { name: 'FormatNumberInput', props: { type: 'amount', showCurrency: true } } },
        { field: 'num4', title: '货币（负数标红）', align: 'right', cellRender: { name: 'FormatNumberInput', showNegativeStatus: true, props: { type: 'amount', showCurrency: true } } }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', num1: 10000000, num2: 10000000, num3: 10000000, num4: 10000000, num5: 1000 },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', num1: -20000, num2: -20000, num3: -20000, num4: -20000, num5: 0.1 },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', num1: null, num2: null, num3: null, num4: null, num5: 500.2 },
        { id: 10004, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师', num1: 0, num2: 0, num3: 0, num4: 0, num5: 90.6847 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
