<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import { VxeTablePropTypes } from 'vxe-table'

import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

const rendererConfig: VxeTablePropTypes.RendererConfig = {
  // 定义一个输入框渲染器
  myInput: {
    // 激活编辑时是否自动聚焦
    tableAutoFocus: true,
    // 可编辑激活模板
    renderTableEdit (h, renderOpts, renderParams) {
      const { props = {} } = renderOpts
      const { row, column } = renderParams
      return <vxe-input v-model={row[column.field]} clearable={props.clearable} />
    },
    // 可编辑显示模板
    renderTableCell (h, _renderOpts, renderParams) {
      const { row, column } = renderParams
      return <span>{ row[column.field] }</span>
    }
  },
  // 定义一个看染器1
  myLabel1: {
    // 默认显示模板
    renderTableDefault (h, _renderOpts, renderParams) {
      const { row, column } = renderParams
      const cellValue = row[column.field]
      return <span style="color: red;">{ cellValue }</span>
    }
  },
  // 定义一个看染器2
  myLabel2: {
    // 默认显示模板
    renderTableDefault (h, _renderOpts, renderParams) {
      const { row, column } = renderParams
      const cellValue = row[column.field]
      return <span style="color: blue;">{ cellValue }</span>
    }
  }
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
      rendererConfig,
      editConfig: {
        trigger: 'click',
        mode: 'cell'
      },
      columns: [
        { type: 'seq', width: 50 },
        { field: 'title', title: '任务名称', editRender: { name: 'myInput' } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: 'x1111', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10004, title: '方案评审', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10005, title: '方案设计', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
