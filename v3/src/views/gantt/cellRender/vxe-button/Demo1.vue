<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-table'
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
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200 },
        {
          title: '按钮',
          width: 200,
          cellRender: {
            name: 'VxeButton',
            props: {
              mode: 'text',
              content: '查看',
              status: 'primary'
            },
            events: {
              click (cellParams) {
                const { row } = cellParams
                VxeUI.modal.message({
                  content: `点击了按钮 ${row.title}`,
                  status: 'success'
                })
              }
            }
          }
        },
        {
          title: '下拉按钮',
          width: 200,
          cellRender: {
            name: 'VxeButton',
            props: {
              mode: 'text',
              content: '查看',
              status: 'primary',
              options: [
                { name: '1', content: '下拉按钮1', status: 'primary' },
                { name: '2', content: '下拉按钮2', status: 'error' },
                { name: '3', content: '下拉按钮3' }
              ]
            },
            events: {
              click (cellParams) {
                const { row } = cellParams
                VxeUI.modal.message({
                  content: `点击了按钮 ${row.title}`,
                  status: 'success'
                })
              },
              dropdownClick (cellParams) {
                const { row } = cellParams
                VxeUI.modal.message({
                  content: `点击了下拉按钮 ${row.title}`,
                  status: 'success'
                })
              }
            }
          }
        }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师' },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师' },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
