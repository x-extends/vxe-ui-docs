<template>
  <div>
    <vxe-gantt v-bind="ganttOptions" @page-change="pageChangeEvent">
      <template #pagerRight>
        <span style="background: #f7b6b6;">右侧</span>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps, VxeGanttPropTypes } from 'vxe-gantt'
import type { VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

const allList: RowVO[] = [
  { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 86 },
  { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 82 },
  { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 93 },
  { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 76 },
  { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 74 },
  { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 88 },
  { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 81 },
  { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 95 },
  { id: 10009, title: '测试用例编制', start: '2024-03-19', end: '2024-03-20', progress: 89 },
  { id: 10010, title: '上线部署', start: '2024-03-12', end: '2024-03-20', progress: 84 },
  { id: 10011, title: '用户验收', start: '2024-03-01', end: '2024-03-04', progress: 80 },
  { id: 10012, title: '性能优化', start: '2024-03-02', end: '2024-03-08', progress: 77 },
  { id: 10013, title: '安全审查', start: '2024-03-08', end: '2024-03-11', progress: 90 },
  { id: 10014, title: '版本复盘', start: '2024-03-12', end: '2024-03-16', progress: 79 },
  { id: 10015, title: '功能验收', start: '2024-03-05', end: '2024-03-06', progress: 82 },
  { id: 10016, title: '灰度发布', start: '2024-03-06', end: '2024-03-11', progress: 81 },
  { id: 10017, title: '需求变更确认', start: '2024-03-08', end: '2024-03-09', progress: 72 },
  { id: 10018, title: '项目总结', start: '2024-03-24', end: '2024-03-26', progress: 75 },
  { id: 10019, title: '培训支持', start: '2024-03-20', end: '2024-03-28', progress: 75 },
  { id: 10020, title: '问题修复', start: '2024-03-23', end: '2024-03-28', progress: 77 },
  { id: 10021, title: '文档编写', start: '2024-03-16', end: '2024-03-25', progress: 74 },
  { id: 10022, title: '环境搭建', start: '2024-03-05', end: '2024-03-24', progress: 88 }
]

export default Vue.extend({
  data () {
    const pagerConfig: VxeWithRequired<VxeGanttPropTypes.PagerConfig, 'currentPage' | 'pageSize'> = {
      total: 0,
      currentPage: 1,
      pageSize: 10,
      slots: {
        right: 'pagerRight'
      }
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
      loading: false,
      border: true,
      height: 500,
      pagerConfig,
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
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 },
        { field: 'progress', title: '进度', width: 100 }
      ],
      data: []
    }

    return {
      ganttOptions,
      pagerConfig
    }
  },
  created () {
    this.handlePageData()
  },
  methods: {
    // 前端分页
    handlePageData () {
      this.ganttOptions.loading = true
      setTimeout(() => {
        const { pageSize, currentPage } = this.pagerConfig
        this.pagerConfig.total = allList.length
        this.ganttOptions.data = allList.slice((currentPage - 1) * pageSize, currentPage * pageSize)
        this.ganttOptions.loading = false
      }, 100)
    },
    pageChangeEvent ({ pageSize, currentPage }) {
      this.pagerConfig.currentPage = currentPage
      this.pagerConfig.pageSize = pageSize
      this.handlePageData()
    }
  }
})
</script>
