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
  name: string
  role: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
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
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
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
              click (cellParams, params) {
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
              click (cellParams, params) {
                VxeUI.modal.message({
                  content: `点击了 ${params.name}`,
                  status: 'success'
                })
              },
              dropdownClick (cellParams, params) {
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
        { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师' },
        { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '测试工程师' },
        { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '产品经理' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
