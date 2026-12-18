<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #pager>
        <vxe-pager v-model:current-page="pageVO.currentPage" v-model:page-size="pageVO.pageSize" :total="pageVO.total" @page-change="pageEvent"></vxe-pager>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { VxeGanttProps } from 'vxe-gantt'
import { VxePagerEvents } from 'vxe-pc-ui'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  showOverflow: true,
  border: true,
  height: 500,
  taskBarConfig: {
    showProgress: true,
    showContent: true
  },
  columns: [
    { field: 'title', title: '任务名称', minWidth: 140 },
    { field: 'start', title: '开始时间', width: 100 },
    { field: 'end', title: '结束时间', width: 100 }
  ],
  data: [
    { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 74 },
    { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 80 },
    { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 77 },
    { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 93 },
    { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 100 },
    { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 88 },
    { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 81 },
    { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 98 },
    { id: 10009, title: '测试用例编制', start: '2024-03-19', end: '2024-03-20', progress: 89 },
    { id: 10010, title: '功能验收', start: '2024-03-12', end: '2024-03-20', progress: 99 }
  ]
})

const pageVO = reactive({
  currentPage: 1,
  pageSize: 20,
  total: 288
})

const pageEvent: VxePagerEvents.PageChange = () => {
  console.log(`currentPage=${pageVO.currentPage} pageSize=${pageVO.pageSize}`)
}
</script>
