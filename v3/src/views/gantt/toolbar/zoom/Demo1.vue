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
  title: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 500,
      printConfig: {},
      columnConfig: {
        resizable: true
      },
      toolbarConfig: {
        // 方式1
        zoom: true,
        buttons: [
          // 方式2
          { name: '自定义最大化按钮', code: 'zoom', round: true, status: 'primary' }
        ],
        tools: [
          // 方式3
          { name: '自定义最大化按钮', code: 'zoom', status: 'success' }
        ]
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 83 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 99 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 74 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 94 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 85 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 78 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 95 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 97 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 73 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 76 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
