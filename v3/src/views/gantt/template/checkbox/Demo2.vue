<template>
  <div>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import type { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = { }

    return {
      ganttOptions
    }
  },
  created () {
    this.ganttOptions = {
      border: true,
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      columns: [
        {
          type: 'checkbox',
          width: 60,
          slots: {
            header: ({ checked, indeterminate }) => {
              return <span class="custom-checkbox" onClick={ this.toggleAllCheckboxEvent }>
            {
              indeterminate
                ? <i class="vxe-icon-square-minus-fill"></i>
                : (
                    checked ? <i class="vxe-icon-square-checked-fill"></i> : <i class="vxe-icon-checkbox-unchecked"></i>
                  )
            }
          </span>
            },
            checkbox: ({ row, checked, indeterminate }) => {
              return <span class="custom-checkbox" onClick={ () => this.toggleCheckboxEvent(row) }>
            {
              indeterminate
                ? <i class="vxe-icon-square-minus-fill"></i>
                : (
                    checked ? <i class="vxe-icon-square-checked-fill"></i> : <i class="vxe-icon-checkbox-unchecked"></i>
                  )
            }
          </span>
            }
          }
        },
        { field: 'title', title: '任务名称', minWidth: 140 },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 99 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 91 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 81 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 91 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 72 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 84 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 89 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 74 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 84 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 72 }
      ]
    }
  },
  methods: {
    toggleAllCheckboxEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.toggleAllCheckboxRow()
      }
    },
    toggleCheckboxEvent (row) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.toggleCheckboxRow(row)
      }
    }
  }
})
</script>
