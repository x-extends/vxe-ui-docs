<template>
  <div>
    <vxe-color-picker v-model="taskNowLineConfig.fontColor"></vxe-color-picker>
    <vxe-color-picker v-model="taskNowLineConfig.bgColor"></vxe-color-picker>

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
      fontColor: '#FF0000',
      bgColor: '#7FFFAA'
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
        { id: 10001, title: '项目启动', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -6)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -2)), progress: 88 },
        { id: 10002, title: '需求调研', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -3)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 3)), progress: 73 },
        { id: 10003, title: '产品设计', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 1)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 9)), progress: 82 }
      ]
    }

    return {
      ganttOptions,
      taskNowLineConfig
    }
  }
})
</script>
