<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.title" :disabled="(row.title || '').indexOf('需求') === 0"></vxe-input>
      </template>

      <template #edit_sex="{ row }">
        <vxe-input v-model="row.responsibleBy"></vxe-input>
      </template>

      <template #edit_age="{ row }">
        <vxe-input v-model="row.progress" :disabled="row.progress < 27"></vxe-input>
      </template>

      <template #edit_address="{ row }">
        <vxe-input v-model="row.description" :disabled="row.responsibleBy === '测试工程师'"></vxe-input>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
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
        { field: 'title', title: '任务名称', editRender: {}, slots: { edit: 'edit_name' } }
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
