
<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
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
      rowConfig: {
        keyField: 'id'
      },
      columnConfig: {
        resizable: true
      },
      columns: [
        {
          title: '基本信息',
          fixed: 'left',
          children: [
            { type: 'seq', width: 70, fixed: 'left' },
            { field: 'title', title: '任务名称', width: 100, fixed: 'left' }
          ]
        },
        {
          title: '更多信息',
          children: [
            { field: 'responsibleBy', title: '负责人', width: 300 },
            { field: 'attr1', title: 'Attr1', width: 300 },
            {
              title: '详细信息',
              children: [
                { field: 'date', title: '日期', width: 400 },
                { field: 'attr2', title: 'Attr2', width: 180 },
                { field: 'attr3', title: 'Attr3', width: 200 },
                { field: 'attr4', title: 'Attr4', width: 300 }
              ]
            }
          ]
        },
        {
          title: '其他信息',
          fixed: 'right',
          children: [
          ]
        }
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
