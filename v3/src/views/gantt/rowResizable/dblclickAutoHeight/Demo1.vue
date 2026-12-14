<template>
  <div>
    <vxe-button status="primary" @click="updateHeight(ganttOptions.data[1], 50)">设置第二行高度50</vxe-button>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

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
      cellConfig: {
        height: 80
      },
      rowConfig: {
        resizable: true
      },
      resizableConfig: {
        isDblclickAutoHeight: true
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
        { type: 'seq', width: 70, rowResize: true },
        { field: 'title', title: '任务名称', minWidth: 300 },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 },
        { field: 'progress', title: '进度(%)', width: 80 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 100 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 82 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 98 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 88 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 80 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 85 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 80 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 81 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 80 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 82 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    updateHeight (rowOrId: RowVO | string | number, height: number) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.setRowHeight(rowOrId, height)
      }
    }
  }
})
</script>
