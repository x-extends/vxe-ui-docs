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
  name: string
  role: string
  hobby1: string
  hobby2: string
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
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'hobby1', title: '只读', width: 300, slots: { default: 'hobby1_default' } },
        { field: 'hobby2', title: '编辑', width: 300, slots: { default: 'hobby2_default' } }
      ],
      data: [
        { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师', hobby1: '', hobby2: '3' },
        { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '测试工程师', hobby1: '2', hobby2: '1' },
        { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '产品经理', hobby1: '1', hobby2: '' }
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
