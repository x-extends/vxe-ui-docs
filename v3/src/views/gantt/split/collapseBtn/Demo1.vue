<template>
  <div>
    左侧表格按钮：<vxe-switch v-model="taskSplitConfig.showCollapseTableButton"></vxe-switch>
    右侧视图按钮：<vxe-switch v-model="taskSplitConfig.showCollapseTaskButton"></vxe-switch>
    自动隐藏：<vxe-switch v-model="taskSplitConfig.autoHideCollapseButton"></vxe-switch>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps, VxeGanttPropTypes } from 'vxe-gantt'

interface RowVO {
  id: number
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const taskSplitConfig: VxeGanttPropTypes.TaskSplitConfig = {
      autoHideCollapseButton: false,
      showCollapseTableButton: true,
      showCollapseTaskButton: true
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskSplitConfig,
      columns: [
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 92 },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 86 },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 83 },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 71 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 95 }
      ]
    }

    return {
      ganttOptions,
      taskSplitConfig
    }
  }
})
</script>
