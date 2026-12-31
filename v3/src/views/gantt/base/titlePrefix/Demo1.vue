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
  description: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      columns: [
        { type: 'seq', width: 70 },
        {
          field: 'title',
          title: '任务名称',
          titlePrefix: {
            content: '提示内容'
          }
        },
        {
          field: 'responsibleBy',
          title: '负责人',
          titlePrefix: {
            icon: 'vxe-icon-user-fill',
            iconStatus: 'primary',
            useHtml: true,
            content: '点击链接：<a href="https://vxeui.com" target="_blank" style="color:#95c7fb;">vxe-ui 官网</a>'
          }
        },
        {
          field: 'progress',
          title: '进度',
          titlePrefix: {
            icon: 'vxe-icon-warning-circle-fill',
            iconStatus: 'warning',
            content: '警告提示'
          }
        },
        {
          field: 'description',
          title: '备注',
          titlePrefix: {
            icon: 'vxe-icon-warning-triangle-fill',
            iconStatus: 'error',
            content: '错误提示'
          }
        }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', description: '等待需求评审确认', start: '2024-03-01', end: '2024-03-04', progress: 10 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', description: '需要测试环境支持', start: '2024-03-03', end: '2024-03-08', progress: 17 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', description: '评审通过后进入开发阶段', start: '2024-03-05', end: '2024-03-12', progress: 24 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', description: '输出设计稿和交互文档', start: '2024-03-07', end: '2024-03-16', progress: 31 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
