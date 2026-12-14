<template>
  <div>
    <vxe-button @click="setMerge1">设置合并1</vxe-button>
    <vxe-button @click="setMerge2">设置合并2</vxe-button>
    <vxe-button status="success" @click="saveMergeData">获取合并规则</vxe-button>

    <vxe-gantt  ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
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
      height: 400,
      mergeHeaderCells: [
        { row: 0, col: 2, rowspan: 1, colspan: 2 }
      ],
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      taskViewConfig: {
        tableStyle: {
          width: 480
        }
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', headerAlign: 'center' },
        { field: 'start', title: '日期', width: 100, headerAlign: 'center' },
        { field: 'end', title: '', width: 100 },
        { field: 'progress', title: '进度(%)', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 85 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 88 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 86 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 99 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 90 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 76 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 98 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 70 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 90 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 75 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    setMerge1 () {
      this.ganttOptions.mergeHeaderCells = [
        { row: 0, col: 2, rowspan: 1, colspan: 2 }
      ]
    },
    setMerge2 () {
      this.ganttOptions.mergeHeaderCells = [
        { row: 0, col: 1, rowspan: 1, colspan: 3 }
      ]
    },
    saveMergeData () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        const mergeList = $gantt.getMergeHeaderCells()
        console.log(mergeList)
      }
    }
  }
})
</script>
