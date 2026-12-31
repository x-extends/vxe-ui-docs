<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.title"></vxe-input>
      </template>

      <template #edit_date="{ row }">
        <vxe-date-picker v-model="row.date"></vxe-date-picker>
      </template>

      <template #edit_year="{ row }">
        <vxe-date-picker v-model="row.year" type="year"></vxe-date-picker>
      </template>

      <template #edit_quarter="{ row }">
        <vxe-date-picker v-model="row.quarter" type="quarter"></vxe-date-picker>
      </template>
      <template #default_quarter="{ row }">
        <span>{{ formatQuarterLabel(row.quarter) }}</span>
      </template>

      <template #edit_month="{ row }">
        <vxe-date-picker v-model="row.month" type="month"></vxe-date-picker>
      </template>

      <template #edit_week="{ row }">
        <vxe-date-picker v-model="row.week" type="week"></vxe-date-picker>
      </template>
      <template #default_week="{ row }">
        <span>{{ formatWeekLabel(row.week) }}</span>
      </template>

      <template #edit_time="{ row }">
        <vxe-date-picker v-model="row.time" type="time"></vxe-date-picker>
      </template>

      <template #edit_datetime="{ row }">
        <vxe-date-picker v-model="row.datetime" type="datetime"></vxe-date-picker>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  responsibleBy: string
  date: string
  time: string
  year: string
  quarter: string
  month: string
  week: string
  datetime: string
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
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 180, editRender: {}, slots: { edit: 'edit_name' } },
        { field: 'date', title: '日期', width: 180, editRender: {}, slots: { edit: 'edit_date' } },
        { field: 'year', title: '年份', width: 180, editRender: {}, slots: { edit: 'edit_year' } },
        { field: 'quarter', title: '季度', width: 180, editRender: {}, slots: { edit: 'edit_quarter', default: 'default_quarter' } },
        { field: 'month', title: '月份', width: 180, editRender: {}, slots: { edit: 'edit_month' } },
        { field: 'week', title: '周', width: 180, editRender: {}, slots: { edit: 'edit_week', default: 'default_week' } },
        { field: 'time', title: '时间', width: 180, editRender: {}, slots: { edit: 'edit_time' } },
        { field: 'datetime', title: '日期带时间', width: 180, editRender: {}, slots: { edit: 'edit_datetime' } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', date: '', time: '', year: '', quarter: '', month: '', week: '', datetime: '', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', date: '', time: '', year: '', quarter: '', month: '', week: '', datetime: '', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', date: '2024-06-06', time: '10:30:45', year: '2024', quarter: '2024-01-01', month: '2024-06', week: '2024-06-03', datetime: '2024-06-06 10:30:45', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    formatQuarterLabel (date: string) {
      if (date) {
        return XEUtils.toDateString(date, 'yyyy 年第 q 季度')
      }
      return ''
    },
    formatWeekLabel (date: string) {
      if (date) {
        return XEUtils.toDateString(date, 'yyyy 年第 WW 周')
      }
      return ''
    }
  }
})
</script>
