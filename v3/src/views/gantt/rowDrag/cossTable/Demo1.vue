<template>
  <div>
    <vxe-button status="success" @click="resultEvent1">获取数据1</vxe-button>
    <vxe-gantt ref="ganttRef1" v-bind="ganttOptions1"></vxe-gantt>

    <vxe-button status="success" @click="resultEvent2">获取数据2</vxe-button>
    <vxe-gantt ref="ganttRef2" v-bind="ganttOptions2"></vxe-gantt>

    <vxe-button status="success" @click="resultEvent3">获取数据3</vxe-button>
    <vxe-gantt ref="ganttRef3" v-bind="ganttOptions3"></vxe-gantt>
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
    const ganttOptions1: VxeGanttProps<RowVO> = {
      border: true,
      height: 240,
      rowConfig: {
        drag: true,
        keyField: 'id'
      },
      rowDragConfig: {
        isCrossTableDrag: true // 允许跨表
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 160, dragSort: true },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 85 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 85 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 83 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 85 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 78 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 99 }
      ]
    }

    const ganttOptions2: VxeGanttProps<RowVO> = {
      border: true,
      height: 240,
      rowConfig: {
        drag: true,
        keyField: 'id'
      },
      rowDragConfig: {
        isCrossTableDrag: true // 允许跨表
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 160, dragSort: true },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 79 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 95 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 92 },
        { id: 10010, title: '上线部署', start: '2024-03-12', end: '2024-03-20', progress: 78 },
        { id: 10011, title: '用户验收', start: '2024-03-01', end: '2024-03-04', progress: 97 },
        { id: 10012, title: '性能优化', start: '2024-03-02', end: '2024-03-08', progress: 75 },
        { id: 10013, title: '安全审查', start: '2024-03-08', end: '2024-03-11', progress: 94 },
        { id: 10014, title: '版本复盘', start: '2024-03-12', end: '2024-03-16', progress: 100 }
      ]
    }

    const ganttOptions3: VxeGanttProps<RowVO> = {
      border: true,
      height: 240,
      rowConfig: {
        drag: true,
        keyField: 'id'
      },
      rowDragConfig: {
        isCrossTableDrag: true // 允许跨表
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 160, dragSort: true },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10015, title: '功能测试', start: '2024-03-05', end: '2024-03-06', progress: 82 },
        { id: 10016, title: '灰度发布', start: '2024-03-06', end: '2024-03-11', progress: 97 },
        { id: 10017, title: '需求变更确认', start: '2024-03-08', end: '2024-03-09', progress: 75 },
        { id: 10018, title: '项目总结', start: '2024-03-24', end: '2024-03-26', progress: 79 },
        { id: 10019, title: '培训支持', start: '2024-03-20', end: '2024-03-28', progress: 71 },
        { id: 10020, title: '问题修复', start: '2024-03-23', end: '2024-03-28', progress: 94 },
        { id: 10021, title: '文档编写', start: '2024-03-16', end: '2024-03-25', progress: 96 },
        { id: 10022, title: '环境搭建', start: '2024-03-05', end: '2024-03-24', progress: 72 },
        { id: 10023, title: '运维监控', start: '2024-03-08', end: '2024-03-28', progress: 99 },
        { id: 10024, title: '数据迁移', start: '2024-03-09', end: '2024-03-16', progress: 78 }
      ]
    }

    return {
      ganttOptions1,
      ganttOptions2,
      ganttOptions3
    }
  },
  methods: {
    resultEvent1 () {
      const $gantt = this.$refs.ganttRef1 as VxeGanttInstance<RowVO>
      if ($gantt) {
        const { insertRecords, removeRecords } = $gantt.getRecordset()
        const tableData = $gantt.getFullData()
        VxeUI.modal.message({
          content: `新增：${insertRecords.length} 删除：${removeRecords.length} 现有：${tableData.length}`,
          status: 'success'
        })
      }
    },
    resultEvent2 () {
      const $gantt = this.$refs.ganttRef1 as VxeGanttInstance<RowVO>
      if ($gantt) {
        const { insertRecords, removeRecords } = $gantt.getRecordset()
        const tableData = $gantt.getFullData()
        VxeUI.modal.message({
          content: `新增：${insertRecords.length} 删除：${removeRecords.length} 现有：${tableData.length}`,
          status: 'success'
        })
      }
    },
    resultEvent3 () {
      const $gantt = this.$refs.ganttRef1 as VxeGanttInstance<RowVO>
      if ($gantt) {
        const { insertRecords, removeRecords } = $gantt.getRecordset()
        const tableData = $gantt.getFullData()
        VxeUI.modal.message({
          content: `新增：${insertRecords.length} 删除：${removeRecords.length} 现有：${tableData.length}`,
          status: 'success'
        })
      }
    }
  }
})
</script>
