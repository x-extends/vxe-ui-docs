<template>
  <div>
    <vxe-gantt
      v-bind="ganttOptions"
      @page-change="pageChangeEvent"
      @filter-change="filterChangeEvent"
      @clear-all-filter="clearAllFilterEvent">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  num: string
  num2: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const queryFilterConfs: {
      field: string
      vals: string[]
    }[] = []

    const pageVO = {
      currentPage: 1,
      pageSize: 10,
      total: 0
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskConfig: {
        titleField: 'title'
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
      loading: false,
      height: 400,
      columnConfig: {
        resizable: true
      },
      filterConfig: {
        remote: true
      },
      pagerConfig: pageVO,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 300 },
        {
          field: 'responsibleBy',
          title: '负责人',
          width: 240,
          filters: [
            { label: '开发工程师', value: '开发工程师' },
            { label: '测试工程师', value: '测试工程师' },
            { label: '产品经理', value: '产品经理' },
            { label: '设计师', value: '设计师' }
          ]
        },
        {
          field: 'responsibleBy',
          title: '负责人',
          width: 200,
          filters: [
            { label: '开发工程师', value: '开发工程师' },
            { label: '测试工程师', value: '测试工程师' },
            { label: '产品经理', value: '产品经理' },
            { label: '设计师', value: '设计师' }
          ]
        }
      ],
      data: []
    }

    return {
      ganttOptions,
      pageVO,
      queryFilterConfs
    }
  },
  methods: {
    // 模拟后端接口
    loadList () {
      const mockList = [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', num: '3.8', num2: '3.8', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', num: '511', num2: '511', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', num: '12.8', num2: '12.8', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', num: '103', num2: '103', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10005, title: '界面设计', responsibleBy: '开发工程师', num: '56', num2: '56', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10006, title: '前端实现', responsibleBy: '设计师', num: '49', num2: '49', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, title: '后端实现', responsibleBy: '测试工程师', num: '400.9', num2: '400.9', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10008, title: '接口联调', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10009, title: '测试用例编制', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10010, title: '功能测试', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10011, title: '性能优化', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10012, title: '功能验收', responsibleBy: '测试工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10013, title: '上线部署', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10014, title: '文档整理', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10015, title: '环境搭建', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10016, title: '数据迁移', responsibleBy: '测试工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10017, title: '代码审查', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10018, title: '原型设计', responsibleBy: '产品经理', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10019, title: '数据库设计', responsibleBy: '设计师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10020, title: '安全测试', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10021, title: '项目立项', responsibleBy: '设计师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10022, title: '需求确认', responsibleBy: '产品经理', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10023, title: '方案评审', responsibleBy: '产品经理', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10024, title: '方案设计', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10023, title: '界面设计', responsibleBy: '产品经理', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10025, title: '前端实现', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10026, title: '后端实现', responsibleBy: '设计师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10027, title: '接口联调', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10028, title: '测试用例编制', responsibleBy: '设计师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10029, title: '功能测试', responsibleBy: '测试工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]

      this.ganttOptions.loading = true
      const searchConfs = this.queryFilterConfs
      setTimeout(() => {
        const { pageSize, currentPage } = this.pageVO
        const result = searchConfs.length
          ? mockList.filter(item => {
            return searchConfs.every(fItem => {
              const cellValue = item[fItem.field]
              return fItem.vals.some(val => `${cellValue}`.indexOf(val) > -1)
            })
          })
          : mockList
        this.pageVO.total = result.length
        this.ganttOptions.data = result.slice((currentPage - 1) * pageSize, currentPage * pageSize)
        this.ganttOptions.loading = false
      }, 300)
    },
    pageChangeEvent ({ currentPage, pageSize }) {
      this.pageVO.currentPage = currentPage
      this.pageVO.pageSize = pageSize
      this.loadList()
    },
    filterChangeEvent ({ filterList }) {
      const searchConfs = filterList.map(item => {
        return {
          field: item.field,
          vals: item.values
        }
      })
      this.queryFilterConfs = searchConfs
      this.pageVO.currentPage = 1
      this.loadList()
    },
    clearAllFilterEvent () {
      this.queryFilterConfs = []
      this.pageVO.currentPage = 1
      this.loadList()
    }
  },
  created () {
    this.loadList()
  }
})
</script>
