<template>
  <div>
    <vxe-button status="primary" @click="modeRow(ganttOptions.data[0], ganttOptions.data[2])">Test1 移动到 Test3</vxe-button>
    <vxe-button status="primary" @click="modeRow(ganttOptions.data[1], ganttOptions.data[5])">Test2 移动到 Test6</vxe-button>
    <vxe-button status="success" @click="resultEvent">获取数据</vxe-button>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions">
      <template #action="{ row, rowIndex }">
        <vxe-button mode="text" status="primary" :disabled="rowIndex <= 0" @click="modePrevRow(row)">上移</vxe-button>
        <vxe-button mode="text" status="primary" :disabled="rowIndex >= ganttOptions.data.length - 1" @click="modeNextRow(row)">下移</vxe-button>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps, VxeGanttInstance, VxeWithRequired } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'data'> = {
      border: true,
      rowConfig: {
        drag: true
      },
      rowDragConfig: {
        showIcon: false
      },
      columnConfig: {
        resizable: true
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
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200, dragSort: true },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 },
        { field: 'action', title: '操作', fixed: 'right', width: 120, slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 70 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 97 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 97 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 100 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 85 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 73 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 90 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 97 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 73 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 82 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    modeNextRow (row: RowVO) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.moveRowTo(row, 1)
      }
    },
    modePrevRow (row: RowVO) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.moveRowTo(row, -1)
      }
    },
    modeRow (row: RowVO, targetRow: RowVO) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.moveRowTo(row, targetRow)
      }
    },
    resultEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        const tableData = $gantt.getFullData()
        console.log(tableData)
      }
    }
  }
})
</script>
