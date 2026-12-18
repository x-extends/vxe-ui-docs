<template>
  <div>
    <vxe-radio-group v-model="taskNowLineConfig.width">
      <vxe-radio-button :checked-value="1" content="1px"></vxe-radio-button>
      <vxe-radio-button :checked-value="3" content="3px"></vxe-radio-button>
      <vxe-radio-button :checked-value="5" content="5px"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps, VxeGanttPropTypes } from 'vxe-gantt'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const taskNowLineConfig: VxeGanttPropTypes.TaskNowLineConfig = {
      width: 1
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskNowLineConfig,
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      taskViewConfig: {
        showNowLine: true,
        tableStyle: {
          width: 480
        }
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 160 },
        { field: 'end', title: '结束时间', width: 160 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -6)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -2)), progress: 85 },
        { id: 10002, title: '需求确认', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -3)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 3)), progress: 87 },
        { id: 10003, title: '方案设计', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 1)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 9)), progress: 88 }
      ]
    }

    return {
      ganttOptions,
      taskNowLineConfig
    }
  }
})
</script>
