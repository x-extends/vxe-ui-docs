<template>
  <div>
    <div>
      <vxe-button @click="expandFieldEvent">展开分组行字段 role</vxe-button>
      <vxe-button @click="expandAllEvent">展开所有</vxe-button>
      <vxe-button @click="clearExpandEvent">关闭所有</vxe-button>
    </div>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps, VxeGanttInstance } from 'vxe-gantt'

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
      aggregateConfig: {
        groupFields: ['start']
      },
      taskBarConfig: {
        showProgress: true,
        showContent: true,
        barStyle: {
          round: true,
          bgColor: '#f56565',
          completedBgColor: '#65c16f'
        }
      },
      taskViewConfig: {
        tableStyle: {
          width: 480
        }
      },
      columns: [
        { field: 'title', title: '任务名称', rowGroupNode: true },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 74 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 96 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 79 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 71 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 76 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 94 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 92 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 96 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 76 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 98 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    expandFieldEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.setRowGroupExpandByField('role', true)
      }
    },
    expandAllEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.setAllRowGroupExpand(true)
      }
    },
    clearExpandEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.clearRowGroupExpand()
      }
    }
  }
})
</script>
