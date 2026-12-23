<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="tsx">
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
      columns: [],
      data: [
        { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师' },
        { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '测试工程师' },
        { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '产品经理' }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    clickEvent  (params) {
      VxeUI.modal.message({
        content: `点击了 ${params.name}`,
        status: 'success'
      })
    }
  },
  created () {
    this.ganttOptions.columns = [
      { type: 'seq', width: 70 },
      { field: 'name', title: '姓名', minWidth: 200 },
      {
        title: '按钮组',
        width: 200,
        slots: {
          default: () => {
            return <vxe-button-group mode="text" onClick={this.clickEvent}>
              <vxe-button name="del">查看</vxe-button>
              <vxe-button status="error" name="error">删除</vxe-button>
            </vxe-button-group>
          }
        }
      }
    ]
  }
})
</script>
