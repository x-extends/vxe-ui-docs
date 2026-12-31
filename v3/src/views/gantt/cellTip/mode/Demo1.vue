<template>
  <div>
    表头：<vxe-radio-group v-model="headerTooltipConfig.mode">
      <vxe-radio-button checked-value="tooltip" content="tooltip"></vxe-radio-button>
      <vxe-radio-button checked-value="title" content="title"></vxe-radio-button>
      <vxe-radio-button checked-value="ellipsis" content="ellipsis"></vxe-radio-button>
    </vxe-radio-group>
    表体：<vxe-radio-group v-model="tooltipConfig.mode">
      <vxe-radio-button checked-value="tooltip" content="tooltip"></vxe-radio-button>
      <vxe-radio-button checked-value="title" content="title"></vxe-radio-button>
      <vxe-radio-button checked-value="ellipsis" content="ellipsis"></vxe-radio-button>
    </vxe-radio-group>
    表尾：<vxe-radio-group v-model="footerTooltipConfig.mode">
      <vxe-radio-button checked-value="tooltip" content="tooltip"></vxe-radio-button>
      <vxe-radio-button checked-value="title" content="title"></vxe-radio-button>
      <vxe-radio-button checked-value="ellipsis" content="ellipsis"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  responsibleBy: string
  date: string
  rate: number
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const tooltipConfig: VxeTablePropTypes.TooltipConfig<RowVO> = {
      mode: 'tooltip'
    }

    const headerTooltipConfig: VxeTablePropTypes.HeaderTooltipConfig<RowVO> = {
      mode: 'tooltip'
    }

    const footerTooltipConfig: VxeTablePropTypes.FooterTooltipConfig<RowVO> = {
      mode: 'tooltip'
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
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
      height: 300,
      showFooter: true,
      tooltipConfig,
      headerTooltipConfig,
      footerTooltipConfig,
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 140 },
        { field: 'responsibleBy', title: '负责人' },
        { field: 'date', title: '日期日期日期日期日期日期日期日期日期日期日期日期日期', width: 200 },
        { field: 'rate', title: '费率' }
      ],
      data: [
        { title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '前端', date: '2020-02-14', rate: 5 },
        { title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '后端', date: '2020-02-22', rate: 2 },
        { title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '前端', date: '2020-01-01', rate: 0 },
        { title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师', date: '2020-02-23', rate: 1 },
        { title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '前端', date: '2020-01-20', rate: 3 }
      ],
      footerData: [
        { seq: '合计', title: '111111111111', rate: '3333333333333333333333333333333333333333' }
      ]
    }

    return {
      ganttOptions,
      tooltipConfig,
      headerTooltipConfig,
      footerTooltipConfig
    }
  }
})
</script>
