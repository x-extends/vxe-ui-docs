<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #role_default="{ row }">
        <vxe-link :href="`https://vxeui.com?id=${row.id}`">{{ row.responsibleBy }}</vxe-link>
      </template>

      <template #address_default="{ row }">
        <vxe-link :href="`https://vxeui.com?id=${row.id}&name=${row.title}`" status="error" target="_blank">{{ row.description }}</vxe-link>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="tsx">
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
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200 },
        { field: 'responsibleBy', title: '负责人', width: 120, slots: { default: 'role_default' } }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师' },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师' },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理' },
        { id: 10004, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
