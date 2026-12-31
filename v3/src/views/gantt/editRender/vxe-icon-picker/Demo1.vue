<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  icon1: string
  icon2: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const icon2EditRender: VxeColumnPropTypes.EditRender<RowVO> = {
      name: 'VxeIconPicker',
      options: [
        'home', 'company', 'comment', 'setting', 'send', 'envelope', 'envelope-open', 'bell', 'search', 'print', 'pc', 'goods', 'chart-line', 'edit', 'delete', 'save', 'sunny', 'rmb', 'usd', 'user'
      ]
    }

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
        { field: 'title', title: '任务名称', minWidth: 180, editRender: { name: 'VxeInput', props: { clearable: true } } },
        { field: 'icon1', title: '图标1', width: 100, editRender: { name: 'VxeIconPicker' } },
        { field: 'icon2', title: '图标2', width: 100, editRender: icon2EditRender }
      ],
      data: [
        { id: 10001, title: '项目立项', icon1: '', icon2: 'vxe-icon-home', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', icon1: 'vxe-icon-home', icon2: '', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      icon2EditRender
    }
  }
})
</script>
