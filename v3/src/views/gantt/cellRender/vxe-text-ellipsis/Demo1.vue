<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeColumnPropTypes } from 'vxe-table'
import type { VxeTextEllipsisProps } from 'vxe-pc-ui'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
  description: string
}

export default Vue.extend({
  data () {
    const descriptionCellRender: VxeColumnPropTypes.CellRender<RowVO, VxeTextEllipsisProps> = {
      name: 'VxeTextEllipsis',
      props: {
        lineClamp: 3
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
      height: 500,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'description', title: '备注', cellRender: descriptionCellRender }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', description: '任务备注说明' },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', description: '任务备注说明' },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', description: '任务备注说明' },
        { id: 10004, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师', description: '任务备注说明' },
        { id: 10005, title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师', description: '任务备注说明' },
        { id: 10006, title: '前端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', description: '任务备注说明' },
        { id: 10007, title: '后端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', description: '任务备注说明' },
        { id: 10008, title: '接口联调', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师', description: '任务备注说明' }
      ]
    }

    return {
      ganttOptions,
      descriptionCellRender
    }
  }
})
</script>
