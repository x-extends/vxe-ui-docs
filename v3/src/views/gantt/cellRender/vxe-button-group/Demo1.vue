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
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200 },
        {
          title: '按钮组',
          width: 200,
          cellRender: {
            name: 'VxeButtonGroup',
            props: {
              mode: 'text'
            },
            options: [
              { content: '查看', name: 'view' },
              { content: '删除', status: 'error', name: 'del' }
            ],
            events: {
              click (_cellParams, params) {
                VxeUI.modal.message({
                  content: `点击了 ${params.name}`,
                  status: 'success'
                })
              }
            }
          }
        },
        {
          title: '下拉按钮组',
          width: 300,
          cellRender: {
            name: 'VxeButtonGroup',
            props: {
              mode: 'text'
            },
            options: [
              { content: '查看', name: 'view' },
              {
                content: '下拉按钮A',
                name: 'A',
                options: [
                  { name: 'A1', content: '下拉按钮1' },
                  { name: 'A2', content: '下拉按钮2' },
                  { name: 'A3', content: '下拉按钮3' }
                ]
              },
              {
                content: '下拉按钮B',
                status: 'error',
                name: 'B',
                options: [
                  { name: 'B1', content: '下拉按钮1', status: 'success' },
                  { name: 'B2', content: '下拉按钮2', status: 'primary' }
                ]
              }
            ],
            events: {
              click (_cellParams, params) {
                VxeUI.modal.message({
                  content: `点击了 ${params.name}`,
                  status: 'success'
                })
              },
              dropdownClick (_cellParams, params) {
                VxeUI.modal.message({
                  content: `点击了下拉按钮 ${params.name}`,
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
