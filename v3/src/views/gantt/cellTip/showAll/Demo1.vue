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
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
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
      height: 300,
      tooltipConfig: {
        theme: 'light',
        maxWidth: 600,
        contentMethod (params) {
          const { column } = params
          if (column.field === 'name') {
            // 当返回任意值时使用自定义模板来渲染
            return true
          }
          // 其他列返回null不做处理
          return null
        }
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'title', title: '名称（显示表格提示）', minWidth: 140 },
        { field: 'responsibleBy', title: '负责人' },
        { field: 'date', title: '日期', width: 200 },
        { field: 'rate', title: '费率' }
      ],
      data: [
        { title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '前端', date: '2020-02-14', rate: 5 },
        { title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '后端', date: '2020-02-22', rate: 2 },
        { title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '前端', date: '2020-01-01', rate: 0 },
        { title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师', date: '2020-02-23', rate: 1 },
        { title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '前端', date: '2020-01-20', rate: 3 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
