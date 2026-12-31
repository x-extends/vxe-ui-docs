<template>
  <div>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

const sumMethod = (list: RowVO[], field: string) => {
  let num = 0
  list.forEach(row => {
    num += Number(row[field])
  })
  return num
}

const meanMethod = (list: RowVO[], field: string) => {
  let num = 0
  list.forEach(row => {
    num += Number(row[field])
  })
  return (num / list.length).toFixed(2)
}

export default Vue.extend({
  data () {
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
      height: 400,
      showFooter: true,
      columns: [
        { field: 'id', title: 'ID' },
        {
          field: 'title',
          title: '任务名称',
          filters: [
            { label: '项目立项', value: '项目立项' },
            { label: '需求确认', value: '需求确认' },
            { label: '方案评审', value: '方案评审' },
            { label: '方案设计', value: '方案设计' }
          ]
        },
        {
          field: 'responsibleBy',
          title: '负责人',
          filterMultiple: false,
          filters: [
            { label: '开发工程师', value: '开发工程师' },
            { label: '测试工程师', value: '测试工程师' },
            { label: '产品经理', value: '产品经理' },
            { label: '设计师', value: '设计师' }
          ]
        },
        {
          field: 'progress',
          title: '进度',
          filters: [
            { label: '50%', value: 50 },
            { label: '70%', value: 70 },
            { label: '90%', value: 90 }
          ]
        }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10005, title: '界面设计', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10006, title: '前端实现', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, title: '后端实现', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10008, title: '接口联调', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10009, title: '测试用例编制', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 100010, title: '功能测试', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions
    }
  },
  created () {
    this.ganttOptions.footerMethod = ({ columns }) => {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance
      if (!$gantt) {
        return [
          ['合计'],
          ['平均']
        ]
      }
      const { visibleData } = $gantt.getTableData()
      return [
        columns.map((column, index) => {
          if (index === 0) {
            return '合计'
          }
          if (column.field === 'age') {
            return sumMethod(visibleData as RowVO[], column.field)
          }
          return '-'
        }),
        columns.map((column, index) => {
          if (index === 0) {
            return '平均'
          }
          if (column.field === 'age') {
            return meanMethod(visibleData as RowVO[], column.field)
          }
          return '-'
        })
      ]
    }
  }
})
</script>
