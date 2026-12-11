<template>
  <div>
    <vxe-button status="success" @click="getSelectEvent">获取已选</vxe-button>
    <vxe-gantt
      ref="ganttRef"
      v-bind="ganttOptions"
      @page-change="handlePageChange"
      @init-rendered="handleInitRendered"
    ></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-gantt'
import type { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

const allList = [
  { id: 10001, title: '任务R790', start: '2024-03-01', end: '2024-03-04', progress: 3 },
  { id: 10002, title: '任务C30456572349', start: '2024-03-03', end: '2024-03-08', progress: 10 },
  { id: 10003, title: '任务E563', start: '2024-03-03', end: '2024-03-11', progress: 90 },
  { id: 10004, title: '任务P687', start: '2024-03-05', end: '2024-03-11', progress: 15 },
  { id: 10005, title: '任务L8412430903', start: '2024-03-08', end: '2024-03-15', progress: 100 },
  { id: 10006, title: '任务B567', start: '2024-03-10', end: '2024-03-21', progress: 0 },
  { id: 10007, title: '任务V513802134450', start: '2024-03-15', end: '2024-03-24', progress: 70 },
  { id: 10008, title: '任务G110', start: '2024-03-20', end: '2024-03-29', progress: 50 },
  { id: 10009, title: '任务I802', start: '2024-03-19', end: '2024-03-20', progress: 5 },
  { id: 10010, title: '任务W61007467', start: '2024-03-12', end: '2024-03-20', progress: 30 },
  { id: 10011, title: '任务T903', start: '2024-03-01', end: '2024-03-04', progress: 20 },
  { id: 10012, title: '任务E425', start: '2024-03-02', end: '2024-03-08', progress: 50 },
  { id: 10013, title: '任务M226', start: '2024-03-08', end: '2024-03-11', progress: 10 },
  { id: 10014, title: '任务F4180052341', start: '2024-03-12', end: '2024-03-16', progress: 100 },
  { id: 10015, title: '任务K778', start: '2024-03-05', end: '2024-03-06', progress: 0 },
  { id: 10016, title: '任务D554', start: '2024-03-06', end: '2024-03-11', progress: 10 },
  { id: 10017, title: '任务S544', start: '2024-03-08', end: '2024-03-09', progress: 0 },
  { id: 10018, title: '任务B980004523', start: '2024-03-24', end: '2024-03-26', progress: 80 },
  { id: 10019, title: '任务X443', start: '2024-03-20', end: '2024-03-28', progress: 10 },
  { id: 10020, title: '任务Z8063', start: '2024-03-23', end: '2024-03-28', progress: 60 },
  { id: 10021, title: '任务Q2547', start: '2024-03-16', end: '2024-03-25', progress: 10 },
  { id: 10022, title: '任务U9630', start: '2024-03-05', end: '2024-03-24', progress: 0 },
  { id: 10023, title: '任务R427953', start: '2024-03-08', end: '2024-03-28', progress: 5 },
  { id: 10024, title: '任务H467983', start: '2024-03-09', end: '2024-03-16', progress: 50 }
]

export default Vue.extend({
  data () {
    const pagerVO = {
      total: 0,
      currentPage: 1,
      pageSize: 10
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
      showOverflow: true,
      border: true,
      loading: false,
      height: 500,
      rowConfig: {
        keyField: 'id'
      },
      checkboxConfig: {
        reserve: true
      },
      pagerConfig: pagerVO,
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
        { type: 'checkbox', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: []
    }

    return {
      pagerVO,
      ganttOptions
    }
  },
  mounted () {
    this.handlePageData()
  },
  methods: {
    // 模拟前端分页
    handlePageData () {
      this.ganttOptions.loading = true
      setTimeout(() => {
        const { pageSize, currentPage } = this.pagerVO
        this.pagerVO.total = allList.length
        this.ganttOptions.data = allList.slice((currentPage - 1) * pageSize, currentPage * pageSize)
        this.ganttOptions.loading = false
      }, 100)
    },
    handlePageChange ({ pageSize, currentPage }: { pageSize: number, currentPage: number }) {
      this.pagerVO.currentPage = currentPage
      this.pagerVO.pageSize = pageSize
      this.handlePageData()
    },
    handleInitRendered () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.setCheckboxRowByKey([10006, 10012, 10021], true)
      }
    },
    getSelectEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        const selectRecords = $gantt.getCheckboxRecords()
        const selectReserveRecords = $gantt.getCheckboxReserveRecords()
        console.log(selectRecords)
        console.log(selectReserveRecords)
        VxeUI.modal.message({
          content: `总共勾选： ${selectRecords.length + selectReserveRecords.length} 条，当前页勾选：${selectRecords.length} 条，已保留勾选：${selectReserveRecords.length} 条`,
          status: 'success'
        })
      }
    }
  }
})
</script>
