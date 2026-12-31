<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #hobby1_default="{ row }">
        <vxe-radio-group v-model="row.hobby1" :options="hobbyOptions" disabled></vxe-radio-group>
      </template>
      <template #hobby2_default="{ row }">
        <vxe-radio-group v-model="row.hobby2" :options="hobbyOptions"></vxe-radio-group>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  hobby1: string
  hobby2: string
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
        { field: 'hobby1', title: '只读', width: 300, slots: { default: 'hobby1_default' } },
        { field: 'hobby2', title: '编辑', width: 300, slots: { default: 'hobby2_default' } }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', hobby1: '', hobby2: '3' },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', hobby1: '2', hobby2: '1' },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', hobby1: '1', hobby2: '' }
      ]
    }

    return {
      hobbyOptions: [
        { label: '爬山', value: '1' },
        { label: '游泳', value: '2' },
        { label: '干饭', value: '3' }
      ],
      ganttOptions
    }
  }
})
</script>
