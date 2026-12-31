<template>
  <div>
    name编辑：<vxe-switch v-model="titleEditRender.enabled"></vxe-switch>
    sex编辑：<vxe-switch v-model="responsibleEditRender.enabled"></vxe-switch>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeColumnPropTypes } from 'vxe-table'

import { VxeGanttProps } from 'vxe-gantt'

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
    const titleEditRender: VxeColumnPropTypes.EditRender = {
      name: 'VxeInput',
      enabled: true
    }

    const responsibleEditRender: VxeColumnPropTypes.EditRender = {
      name: 'VxeSelect',
      enabled: true,
      options: [
        { label: '测试', value: '测试' },
        { label: '前端', value: '前端' }
      ]
    }

    const progressEditRender: VxeColumnPropTypes.EditRender = {
      name: 'VxeNumberInput',
      props: {
        type: 'integer'
      }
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
        mode: 'cell'
      },
      columns: [
        { type: 'seq', width: 50 },
        { field: 'title', title: '任务名称', editRender: titleEditRender }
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
      ganttOptions,
      titleEditRender,
      responsibleEditRender,
      progressEditRender
    }
  }
})
</script>
