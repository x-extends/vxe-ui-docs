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
      columnConfig: {
        resizable: true
      },
      resizableConfig: {
        maxWidth: 1000
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200 },
        { field: 'time', title: '时间', width: 120, maxWidth: 200 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师' },
        { id: 10002, title: '完成登录模块的接口联调与回归测试并输出验收报告', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '前端开发组、后端开发组与测试组联合负责' },
        { id: 10003, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理' },
        { id: 10004, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: 'UI设计师' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
