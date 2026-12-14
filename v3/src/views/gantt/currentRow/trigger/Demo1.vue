<template>
  <div>
    <vxe-gantt
      ref="ganttRef"
      v-bind="ganttOptions"
      @cell-click="cellClickEvent"
      @task-cell-click="taskCellClickEvent">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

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
      height: 300,
      loading: false,
      rowConfig: {
        isCurrent: true,
        isHover: true
      },
      currentRowConfig: {
        trigger: 'manual'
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
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 3 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 10 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 90 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 15 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 100 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 5 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 70 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 50 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 5 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 10 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    cellClickEvent ({ row }) {
      // 异步判断是否选中
      this.ganttOptions.loading = true
      setTimeout(() => {
        if (row.progress > 30) {
          const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
          if ($gantt) {
            $gantt.setCurrentRow(row)
          }
        } else {
          VxeUI.modal.message({
            content: '禁止选中',
            status: 'error'
          })
        }
        this.ganttOptions.loading = false
      }, 300)
    },
    taskCellClickEvent ({ row }) {
      // 异步判断是否选中
      this.ganttOptions.loading = true
      setTimeout(() => {
        if (row.progress > 30) {
          const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
          if ($gantt) {
            $gantt.setCurrentRow(row)
          }
        } else {
          VxeUI.modal.message({
            content: '禁止选中',
            status: 'error'
          })
        }
        this.ganttOptions.loading = false
      }, 300)
    }
  }
})
</script>
