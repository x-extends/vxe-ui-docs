<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  status: string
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
      height: 300,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200 },
        {
          field: 'status',
          title: '标签',
          width: 300,
          slots: {
            default: () => {
              return <span>
            <vxe-tag status="info">未开始</vxe-tag>
            <vxe-tag status="success">已完成</vxe-tag>
            <vxe-tag status="primary">待处理</vxe-tag>
            <vxe-tag status="error">已驳回</vxe-tag>
          </span>
            }
          }
        }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '1' },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '2' },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '3' },
        { id: 10004, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '2' },
        { id: 10005, title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '2' },
        { id: 10006, title: '前端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '3' },
        { id: 10007, title: '后端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '1' },
        { id: 10008, title: '接口联调', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '1' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
