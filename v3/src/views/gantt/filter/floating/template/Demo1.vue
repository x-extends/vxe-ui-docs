<template>
  <div>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions">
      <template #nameFilter="{ option }">
        <vxe-input v-model="option.data" clearable @change="updateNameFilterStatus(option)"></vxe-input>
      </template>

      <template #nameFloatingFilter="{ option, column }">
        <vxe-input v-model="option.data" clearable @change="changeNameFilter(option, column)"></vxe-input>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps, VxeGanttInstance } from 'vxe-gantt'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  responsibleBy: string
  date: string
  start: string
  end: string
  progress: number
  title: string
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
      filterConfig: {
        showIcon: true
      },
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        {
          field: 'title',
          title: '任务名称',
          filters: [
            { data: '' }
          ],
          filterMethod ({ option, row, column }) {
            if (option.data) {
              return `${row[column.field]}`.indexOf(option.data) > -1
            }
            return true
          },
          slots: {
            filter: 'nameFilter',
            floatingFilter: 'nameFloatingFilter'
          }
        },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', date: '2025-10-01', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', date: '2025-10-02', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', date: '2025-10-05', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', date: '2025-10-14', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10005, title: '界面设计', responsibleBy: '开发工程师', date: '2025-09-01', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10006, title: '前端实现', responsibleBy: '开发工程师', date: '2025-08-15', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, title: '后端实现', responsibleBy: '测试工程师', date: '2025-11-12', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10008, title: '接口联调', responsibleBy: '产品经理', date: '2025-11-27', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10009, title: '测试用例编制', responsibleBy: '产品经理', date: '2025-10-18', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 100010, title: '功能测试', responsibleBy: '开发工程师', date: '2025-10-25', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    updateNameFilterStatus (option) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.updateFilterOptionStatus(option, !!option.data)
      }
    },
    changeNameFilter: XEUtils.debounce(function (option, column) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.updateFilterOptionStatus(option, !!option.data)
        $gantt.saveFilter(column) // $table.saveFilterByEvent(new Event('keydown'), column)
      }
    }, 500, { leading: false, trailing: true })
  }
})
</script>
