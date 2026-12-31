<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  num1: number | null
  num2: number | null
  num3: number | null
  num4: number | null
  num5: number | null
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
      height: 400,
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        { field: 'title', title: '任务名称' },
        { field: 'responsibleBy', title: '负责人' },
        { field: 'num1', title: '数值', filterRender: { name: 'VxeNumberInput', props: { clearable: true } } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', num1: 5.66, num2: 10000000, num3: 10000000, num4: 10000000, num5: 1000, start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', num1: -2.33, num2: -20000, num3: -20000, num4: -20000, num5: 0.1, start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', num1: 2.33, num2: null, num3: null, num4: null, num5: 500.2, start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', num1: 0, num2: 0, num3: 0, num4: 0, num5: 90.6847, start: '2024-03-01', end: '2024-03-05', progress: 90 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
