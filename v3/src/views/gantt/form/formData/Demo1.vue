<template>
  <div>
    <vxe-gantt
      v-bind="ganttOptions"
      @form-submit="formSubmitEvent"
      @form-reset="formResetEvent">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      height: 500,
      taskBarConfig: {
        showProgress: true,
        showContent: true,
        barStyle: {
          round: true,
          bgColor: '#f56565',
          completedBgColor: '#65c16f'
        }
      },
      taskViewConfig: {
        tableStyle: {
          width: 480
        }
      },
      formConfig: {
        data: {
          title: '',
          start: '',
          end: ''
        },
        items: [
          { field: 'title', title: '任务名称', span: 6, itemRender: { name: 'VxeInput' } },
          { field: 'start', title: '开始时间', span: 6, itemRender: { name: 'VxeInput' } },
          { field: 'end', title: '结束时间', span: 6, itemRender: { name: 'VxeInput' } },
          {
            span: 6,
            itemRender: {
              name: 'VxeButtonGroup',
              options: [
                { type: 'submit', content: '搜索', status: 'primary' },
                { type: 'reset', content: '重置' }
              ]
            }
          }
        ]
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 },
        { field: 'progress', title: '进度', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 86 },
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 82 },
        { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 93 },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 76 },
        { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 74 },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 88 },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 81 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 95 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    formSubmitEvent () {
      console.log('form submit')
    },
    formResetEvent () {
      console.log('form reset')
    }
  }
})
</script>
