<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #address_default="{ row }">
        <vxe-text-ellipsis v-model="row.description" line-clamp="3"></vxe-text-ellipsis>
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
      height: 500,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师' },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师' },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理' },
        { id: 10004, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师' },
        { id: 10005, title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师' },
        { id: 10006, title: '前端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理' },
        { id: 10007, title: '后端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师' },
        { id: 10008, title: '接口联调', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
