<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  name: string
  role: string
  date: string
  rate: number
  address: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      taskConfig: {
        titleField: 'name'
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
        { field: 'name', title: '名称（显示表格提示）', minWidth: 140 },
        { field: 'role', title: '岗位' },
        { field: 'date', title: '日期', width: 200 },
        { field: 'rate', title: '费率' },
        { field: 'address', title: '地址（默认显示提示）', width: 200 }
      ],
      data: [
        { name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '前端', date: '2020-02-14', rate: 5, address: '地址 地址 地址地址地址 地址 地址地址' },
        { name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '后端', date: '2020-02-22', rate: 2, address: '地址 地址 地址 地址 地址 地址地址 地址 地址 地址 地址 地址地址 地址 地址 地址 地址 地址地址 地址 地址 地址 地址 地址地址 地址 地址 地址 地址 地址地址 地址 地址 地址 地址 地址' },
        { name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '前端', date: '2020-01-01', rate: 0, address: '地址 地址 地址' },
        { name: '赵六4', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '设计师', date: '2020-02-23', rate: 1, address: '地址 地址 地址地址 地址 地址地址 地址 地址地址 地址 地址地址 地址 地址地址 地址 地址地址 地址 地址地址 地址 地址地址 地址 地址' },
        { name: '张三5', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '前端', date: '2020-01-20', rate: 3, address: '地址 地址 地址 地址 地址地址' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
