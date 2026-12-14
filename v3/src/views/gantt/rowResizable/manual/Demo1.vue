<template>
  <div>
    <vxe-button status="primary" @click="updateHeight(ganttOptions.data[1], 80)">设置第二行=80</vxe-button>
    <vxe-button status="primary" @click="updateHeight(10002, 140)">设置第二行=140</vxe-button>
    <vxe-button status="primary" @click="updateBatchHeight()">批量设置高度</vxe-button>
    <vxe-button status="success" @click="getHeight(ganttOptions.data[1])">获取第二行</vxe-button>
    <vxe-button status="success" @click="getHeight(10003)">获取 10003</vxe-button>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import { VxeGanttProps, VxeGanttInstance } from 'vxe-gantt'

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
        resizable: true,
        keyField: 'id'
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
        { type: 'seq', width: 70, fixed: 'left' },
        { field: 'title', title: '任务名称', minWidth: 300 },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 },
        { field: 'progress', title: '进度(%)', width: 80, fixed: 'right' }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 75 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 70 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 86 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 83 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 79 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 74 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 96 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 94 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 98 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 91 }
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
    },
    updateBatchHeight () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        const heightConf = {
          10001: 60,
          10003: 90,
          10004: 50
        }
        $gantt.setRowHeightConf(heightConf)
      }
    },
    getHeight (rowOrId: RowVO | string | number) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        VxeUI.modal.message({
          title: '获取高度',
          content: `高度：${$gantt.getRowHeight(rowOrId)}px`
        })
      }
    }
  }
})
</script>
