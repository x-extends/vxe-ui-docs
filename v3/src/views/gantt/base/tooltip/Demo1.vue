<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  responsibleBy: string
  date: string
  rate: number
  content: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      showFooter: true,
      rowConfig: {
        useKey: true
      },
      columnConfig: {
        useKey: true
      },
      headerTooltipConfig: {
        showAll: true,
        enterable: true,
        contentMethod: ({ column }) => {
          const { field, title } = column
          // 重写默认的提示内容
          if (field === 'date' || field === 'rate') {
            return `自定义表头：${title}`
          }
          // 其余的单元格使用默认行为
          return null
        }
      },
      tooltipConfig: {
        showAll: true,
        enterable: true,
        contentMethod: ({ column, row }) => {
          const { field } = column
          // 重写默认的提示内容
          if (field === 'date' || field === 'rate') {
            return `自定义单元格：${row[field]}`
          }
          // 其余的单元格使用默认行为
          return null
        }
      },
      footerTooltipConfig: {
        showAll: true,
        enterable: true,
        contentMethod: ({ column, row }) => {
          const { field } = column
          // 重写默认的提示内容
          if (field === 'date' || field === 'rate') {
            return `自定义表尾：${row[field]}`
          }
          // 其余的单元格使用默认行为
          return null
        }
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'responsibleBy', title: '负责人' },
        { field: 'date', title: '日期' },
        { field: 'rate', title: '费率' },
        { type: 'html', field: 'content', title: '内容', width: 200 }
      ],
      data: [
        { title: '项目立项', responsibleBy: '前端', date: '2020-02-28', rate: 5, content: 'xxxxx1<br>换行换行11111111111', start: '2024-03-01', end: '2024-03-04', progress: 10 },
        { title: '需求确认', responsibleBy: '后端', date: '2020-02-22', rate: 2, content: 'xxxxx1<br>换行换行2', start: '2024-03-03', end: '2024-03-08', progress: 17 },
        { title: '方案评审', responsibleBy: '前端', date: '2020-01-01', rate: 0, content: 'xxxxx1<br>换行换行<br>3333', start: '2024-03-05', end: '2024-03-12', progress: 24 },
        { title: '方案设计', responsibleBy: '设计师', date: '2020-02-23', rate: 1, content: 'xxxxx1<br>换行换行4', start: '2024-03-07', end: '2024-03-16', progress: 31 },
        { title: '界面设计', responsibleBy: '前端', date: '2020-01-20', rate: 3, content: 'xxxxx1<br>换行换行55', start: '2024-03-09', end: '2024-03-20', progress: 38 }
      ],
      footerData: [
        { seq: '合计', date: '2020-09-05', rate: 999.8 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
