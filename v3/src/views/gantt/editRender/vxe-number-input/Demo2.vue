<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeNumberInputProps } from 'vxe-pc-ui'
import { amountToChinese } from './demo2.util'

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
    const moneyEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeNumberInputProps> = {
      name: 'VxeNumberInput',
      props: {
        type: 'amount',
        showCurrency: true,
        showTooltip: true,
        tooltipConfig: {
          contentMethod ({ value, label }) {
            return value ? `${label}\n${amountToChinese(value)}` : ''
          }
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
        { field: 'title', title: '任务名称', minWidth: 180, editRender: { name: 'VxeInput' } },
        { field: 'float', title: '显示浮动标签', width: 180, editRender: { name: 'VxeNumberInput', props: { type: 'amount', floatContent: '万', showCurrency: true } } },
        { field: 'money', title: '显示中文金额', width: 180, editRender: moneyEditRender }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', num: null, integer: null, float: null, money: 10000, start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', num: 22, integer: 23, float: 22.35, money: null, start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', num: 32, integer: null, float: null, money: null, start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      moneyEditRender
    }
  }
})
</script>
