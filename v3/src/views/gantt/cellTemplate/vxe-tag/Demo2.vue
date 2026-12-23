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
  name: string
  status: string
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
      height: 300,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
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
        { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '1' },
        { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '2' },
        { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '3' },
        { id: 10004, name: '赵六4', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '2' },
        { id: 10005, name: '张三5', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '2' },
        { id: 10006, name: '李四6', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '3' },
        { id: 10007, name: '王五7', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '1' },
        { id: 10008, name: '赵六8', start: '2024-03-01', end: '2024-03-05', progress: 50, status: '1' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
