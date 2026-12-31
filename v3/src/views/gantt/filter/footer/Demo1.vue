<template>
  <div>
    <vxe-gantt
      ref="ganttRef"
      v-bind="ganttOptions"
      @filter-change="filterChangeEvent"
    >
    </vxe-gantt>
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
  return `${num}`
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
    const sumRow: any = {
      id: '合计',
      name: '-',
      sex: '-',
      age: '-',
      address: '-'
    }

    const meanRow: any = {
      id: '平均',
      name: '-',
      sex: '-',
      age: '-',
      address: '-'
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
      ],
      footerData: [
        sumRow,
        meanRow
      ]
    }

    return {
      sumRow,
      meanRow,
      ganttOptions
    }
  },
  mounted () {
    this.updateFooter()
  },
  methods: {
    filterChangeEvent () {
      this.updateFooter()
    },
    handleFilterChange () {
      this.updateFooter()
    },
    updateFooter () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance
      if (!$gantt) {
        return
      }
      const { visibleData } = $gantt.getTableData()
      this.sumRow.age = sumMethod(visibleData as RowVO[], 'age')
      this.meanRow.age = meanMethod(visibleData as RowVO[], 'age')
    }
  }
})
</script>
