<template>
  <div>
    <vxe-gantt v-bind="ganttOptions" v-on="ganttEvents"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { VxeGanttProps, VxeGanttListeners } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

const titleEditRender = reactive({
  name: 'VxeInput',
  props: {
    disabled: false
  }
})

const responsibleEditRender = reactive({
  name: 'VxeInput',
  props: {
    disabled: false
  }
})

const progressEditRender = reactive({
  name: 'VxeNumberInput',
  props: {
    type: 'integer',
    disabled: false
  }
})

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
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
})

const ganttEvents: VxeGanttListeners<RowVO> = {
  editActivated ({ row }) {
  // name 为 'x' 开头的列禁止编辑
    titleEditRender.props.disabled = (row.title || '').indexOf('需求') === 0
    // age 小于 27 的列禁止编辑
    progressEditRender.props.disabled = row.progress < 27
    // sex 值编辑为 1 的列禁止编辑
    responsibleEditRender.props.disabled = row.responsibleBy === '测试工程师'
  }
}
</script>
