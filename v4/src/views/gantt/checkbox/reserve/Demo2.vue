<template>
  <div>
    <vxe-button status="success" @click="getSelectEvent">获取已选</vxe-button>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions" v-on="ganttEvents"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeUI, VxeGanttInstance, VxeGanttProps, VxeGanttListeners } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

const ganttRef = ref<VxeGanttInstance<RowVO>>()

const allList = [
  { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 95 },
  { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 96 },
  { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 90 },
  { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 78 },
  { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 78 },
  { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 72 },
  { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 93 },
  { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 91 },
  { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 77 },
  { id: 10010, title: '上线部署', start: '2024-03-12', end: '2024-03-20', progress: 83 },
  { id: 10011, title: '用户验收', start: '2024-03-01', end: '2024-03-04', progress: 95 },
  { id: 10012, title: '性能优化', start: '2024-03-02', end: '2024-03-08', progress: 89 },
  { id: 10013, title: '安全审查', start: '2024-03-08', end: '2024-03-11', progress: 70 },
  { id: 10014, title: '版本复盘', start: '2024-03-12', end: '2024-03-16', progress: 75 },
  { id: 10015, title: '功能测试', start: '2024-03-05', end: '2024-03-06', progress: 87 },
  { id: 10016, title: '灰度发布', start: '2024-03-06', end: '2024-03-11', progress: 97 },
  { id: 10017, title: '需求变更确认', start: '2024-03-08', end: '2024-03-09', progress: 96 },
  { id: 10018, title: '项目总结', start: '2024-03-24', end: '2024-03-26', progress: 80 },
  { id: 10019, title: '培训支持', start: '2024-03-20', end: '2024-03-28', progress: 82 },
  { id: 10020, title: '问题修复', start: '2024-03-23', end: '2024-03-28', progress: 72 },
  { id: 10021, title: '文档编写', start: '2024-03-16', end: '2024-03-25', progress: 81 },
  { id: 10022, title: '环境搭建', start: '2024-03-05', end: '2024-03-24', progress: 99 },
  { id: 10023, title: '运维监控', start: '2024-03-08', end: '2024-03-28', progress: 96 },
  { id: 10024, title: '数据迁移', start: '2024-03-09', end: '2024-03-16', progress: 84 }
]

const pagerVO = reactive({
  total: 0,
  currentPage: 1,
  pageSize: 10
})

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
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
})

// 模拟前端分页
const handlePageData = () => {
  ganttOptions.loading = true
  setTimeout(() => {
    const { pageSize, currentPage } = pagerVO
    pagerVO.total = allList.length
    ganttOptions.data = allList.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    ganttOptions.loading = false
  }, 100)
}

const ganttEvents: VxeGanttListeners = {
  pageChange ({ pageSize, currentPage }) {
    pagerVO.currentPage = currentPage
    pagerVO.pageSize = pageSize
    handlePageData()
  },
  initRendered () {
    const $gantt = ganttRef.value
    if ($gantt) {
      $gantt.setCheckboxRowByKey([10006, 10012, 10021], true)
    }
  }
}

const getSelectEvent = () => {
  const $gantt = ganttRef.value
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

handlePageData()
</script>
