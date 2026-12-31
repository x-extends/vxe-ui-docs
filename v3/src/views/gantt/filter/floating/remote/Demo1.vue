<template>
  <div>
    <vxe-gantt
      v-bind="ganttOptions"
      @filter-change="handleFilterChange"
      @clear-all-filter="handleClearAllFilter">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  num: string
  num2: string
  date: string
  start: string
  end: string
  progress: number
  title: string
}

interface QueryFilterConf {
  field: string
  vals: string[]
}

export default Vue.extend({
  data () {
    const queryFilterConfs: QueryFilterConf[] = []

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
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        { field: 'title', title: '任务名称', filterRender: { name: 'VxeInput', props: { clearable: true } } },
        {
          field: 'responsibleBy',
          title: '负责人',
          filterRender: {
            name: 'VxeSelect',
            props: {
              clearable: true
            },
            options: [
              { label: '开发工程师', value: '开发工程师' },
              { label: '测试工程师', value: '测试工程师' }
            ]
          },
          cellRender: {
            name: 'FormatSelect',
            options: [
              { label: '开发工程师', value: '开发工程师' },
              { label: '测试工程师', value: '测试工程师' }
            ]
          }
        },
        { field: 'date', title: '日期', filterRender: { name: 'VxeDatePicker', props: { clearable: true } } }
      ],
      data: []
    }

    return {
      queryFilterConfs,
      ganttOptions
    }
  },
  mounted () {
    this.loadList()
  },
  methods: {
    // 模拟后端接口
    loadList () {
      const mockList: RowVO[] = [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', num: '3.8', num2: '3.8', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', num: '511', num2: '511', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', num: '12.8', num2: '12.8', date: '2026-10-10', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', num: '103', num2: '103', date: '2026-10-10', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10005, title: '界面设计', responsibleBy: '开发工程师', num: '56', num2: '56', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10006, title: '前端实现', responsibleBy: '设计师', num: '49', num2: '49', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, title: '后端实现', responsibleBy: '测试工程师', num: '400.9', num2: '400.9', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10008, title: '接口联调', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-10-18', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10009, title: '测试用例编制', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-10-10', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10010, title: '功能测试', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-12-18', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10011, title: '性能优化', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10012, title: '功能验收', responsibleBy: '测试工程师', num: '5000', num2: '5000', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10013, title: '上线部署', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-12-01', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10014, title: '文档整理', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-12-18', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10015, title: '环境搭建', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-12-01', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10016, title: '数据迁移', responsibleBy: '测试工程师', num: '5000', num2: '5000', date: '2026-10-20', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10017, title: '代码审查', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10018, title: '原型设计', responsibleBy: '产品经理', num: '5000', num2: '5000', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10019, title: '数据库设计', responsibleBy: '设计师', num: '5000', num2: '5000', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10020, title: '安全测试', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-12-01', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10021, title: '项目立项', responsibleBy: '设计师', num: '5000', num2: '5000', date: '2026-10-20', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10022, title: '需求确认', responsibleBy: '产品经理', num: '5000', num2: '5000', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10023, title: '方案评审', responsibleBy: '产品经理', num: '5000', num2: '5000', date: '2026-09-01', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10024, title: '方案设计', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-09-01', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10023, title: '界面设计', responsibleBy: '产品经理', num: '5000', num2: '5000', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10025, title: '前端实现', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10026, title: '后端实现', responsibleBy: '设计师', num: '5000', num2: '5000', date: '2026-06-24', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10027, title: '接口联调', responsibleBy: '开发工程师', num: '5000', num2: '5000', date: '2026-06-01', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10028, title: '测试用例编制', responsibleBy: '设计师', num: '5000', num2: '5000', date: '2026-06-24', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10029, title: '功能测试', responsibleBy: '测试工程师', num: '5000', num2: '5000', date: '2026-10-01', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]

      this.ganttOptions.loading = true
      const searchConfs = this.queryFilterConfs
      setTimeout(() => {
        this.ganttOptions.loading = false
        const result = searchConfs.length
          ? mockList.filter(item => {
            return searchConfs.every(fItem => {
              const cellValue = item[fItem.field as keyof RowVO]
              return fItem.vals.some(val => `${cellValue}`.indexOf(val) > -1)
            })
          })
          : mockList
        this.ganttOptions.data = result
        this.ganttOptions.loading = false
      }, 300)
    },
    handleFilterChange ({ filterList }: { filterList: any[] }) {
      const searchConfs: QueryFilterConf[] = filterList.map(item => {
        return {
          field: item.field,
          vals: item.datas
        }
      })
      this.queryFilterConfs = searchConfs
      this.loadList()
    },
    handleClearAllFilter () {
      this.queryFilterConfs = []
      this.loadList()
    }
  }
})
</script>
