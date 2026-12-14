<template>
  <div>
    <vxe-radio-group v-model="taskNowLineConfig.mode">
      <vxe-radio-button checked-value="start" content="靠左"></vxe-radio-button>
      <vxe-radio-button checked-value="center" content="居中"></vxe-radio-button>
      <vxe-radio-button checked-value="end" content="靠右"></vxe-radio-button>
      <vxe-radio-button checked-value="progress" content="实际进度"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { VxeGanttProps, VxeGanttPropTypes } from 'vxe-gantt'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

const taskNowLineConfig = reactive<VxeGanttPropTypes.TaskNowLineConfig>({
  mode: 'start'
})

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  border: true,
  height: 300,
  taskBarConfig: {
    showProgress: true,
    showContent: true
  },
  taskNowLineConfig,
  taskViewConfig: {
    scales: ['month', 'week'],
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
    { id: 10001, title: '项目启动', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -6)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 6)), progress: 75 },
    { id: 10002, title: 'B项目', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -3)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 3)), progress: 92 },
    { id: 10003, title: 'C项目', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 1)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 9)), progress: 100 },
    { id: 10004, title: '灰度发布', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -15)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -3)), progress: 98 },
    { id: 10005, title: 'E项目', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -22)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -8)), progress: 93 },
    { id: 10006, title: 'F项目', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), -1)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 8)), progress: 81 },
    { id: 10007, title: '运维监控', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 1)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 9)), progress: 71 },
    { id: 10008, title: 'H项目', start: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 11)), end: XEUtils.toDateString(XEUtils.getWhatDay(new Date(), 19)), progress: 93 }
  ]
})
</script>
