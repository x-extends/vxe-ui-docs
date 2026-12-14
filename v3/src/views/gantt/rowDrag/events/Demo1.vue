<template>
  <div>
    <vxe-gantt
      v-bind="ganttOptions"
      @row-dragstart="rowDragstartEvent"
      @row-dragend="rowDragendEvent">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps, VxeGanttListeners } from 'vxe-gantt'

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
      rowConfig: {
        drag: true
      },
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      taskViewConfig: {
        tableStyle: {
          width: 380
        }
      },
      columns: [
        { type: 'seq', width: 70, dragSort: true },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 83 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 88 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 93 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 79 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 77 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 84 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 70 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 74 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 71 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 82 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    rowDragstartEvent ({ row }) {
      console.log(`拖拽开始 ${row.title}`)
    },
    rowDragendEvent ({ newRow, oldRow, dragPos }) {
      console.log(`拖拽完成，被拖拽行：${oldRow.title} 目标行：${newRow.title} 目标位置：${dragPos}`)
    }
  }
})
</script>
