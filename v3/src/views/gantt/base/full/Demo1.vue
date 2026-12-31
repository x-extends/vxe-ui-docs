<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const roleOptions = [
      { label: '开发工程师', value: '开发工程师' },
      { label: '测试工程师', value: '测试工程师' },
      { label: '产品经理', value: '产品经理' },
      { label: '设计师', value: '设计师' }
    ]

    const progressOptions = [
      { label: '进度大于30%', value: 30 },
      { label: '进度大于50%', value: 50 },
      { label: '进度大于70%', value: 70 }
    ]

    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      stripe: true,
      loading: false,
      height: 400,
      columnConfig: {
        resizable: true
      },
      rowConfig: {
        isHover: true
      },
      checkboxConfig: {
        labelField: 'id',
        highlight: true,
        range: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { type: 'checkbox', title: 'ID', width: 140 },
        { field: 'title', title: '任务名称', sortable: true },
        {
          field: 'responsibleBy',
          title: '负责人',
          filters: roleOptions,
          filterMultiple: false
        },
        {
          field: 'progress',
          title: '进度',
          filters: progressOptions,
          filterMethod ({ value, row }) {
            return row.progress >= value
          },
          sortable: true
        }
      ],
      data: []
    }

    return {
      ganttOptions
    }
  },
  created () {
    this.ganttOptions.loading = true
    setTimeout(() => {
      this.ganttOptions.data = [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-03', end: '2024-03-08', progress: 17 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-05', end: '2024-03-12', progress: 24 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-07', end: '2024-03-16', progress: 31 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-09', end: '2024-03-20', progress: 38 },
        { id: 10005, title: '界面设计', responsibleBy: '开发工程师', start: '2024-03-11', end: '2024-03-24', progress: 45 },
        { id: 10006, title: '前端实现', responsibleBy: '设计师', start: '2024-03-13', end: '2024-03-28', progress: 52 },
        { id: 10007, title: '后端实现', responsibleBy: '测试工程师', start: '2024-03-15', end: '2024-04-01', progress: 59 },
        { id: 10008, title: '接口联调', responsibleBy: '开发工程师', start: '2024-03-17', end: '2024-04-05', progress: 66 },
        { id: 10009, title: '测试用例编制', responsibleBy: '测试工程师', start: '2024-03-19', end: '2024-04-09', progress: 73 },
        { id: 10010, title: '功能测试', responsibleBy: '开发工程师', start: '2024-03-21', end: '2024-04-13', progress: 80 },
        { id: 10011, title: '性能优化', responsibleBy: '测试工程师', start: '2024-03-23', end: '2024-04-17', progress: 87 },
        { id: 10012, title: '功能验收', responsibleBy: '开发工程师', start: '2024-03-25', end: '2024-04-21', progress: 94 },
        { id: 10013, title: '上线部署', responsibleBy: '测试工程师', start: '2024-03-27', end: '2024-04-25', progress: 11 },
        { id: 10014, title: '文档整理', responsibleBy: '开发工程师', start: '2024-03-29', end: '2024-04-29', progress: 18 },
        { id: 10015, title: '环境搭建', responsibleBy: '测试工程师', start: '2024-04-01', end: '2024-05-03', progress: 25 },
        { id: 10016, title: '数据迁移', responsibleBy: '开发工程师', start: '2024-04-03', end: '2024-05-07', progress: 32 },
        { id: 10017, title: '代码审查', responsibleBy: '测试工程师', start: '2024-04-05', end: '2024-05-11', progress: 39 },
        { id: 10018, title: '原型设计', responsibleBy: '开发工程师', start: '2024-04-07', end: '2024-05-15', progress: 46 },
        { id: 10019, title: '数据库设计', responsibleBy: '测试工程师', start: '2024-04-09', end: '2024-05-19', progress: 53 },
        { id: 10020, title: '安全测试', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-04', progress: 60 }
      ]
      this.ganttOptions.loading = false
    }, 500)
  }
})
</script>
