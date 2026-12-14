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
import type { VxeGanttProps, VxeGanttListeners } from 'vxe-gantt'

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
      showOverflow: true,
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
          { field: 'title', title: '任务名称', itemRender: { name: 'VxeInput' } },
          { field: 'start', title: '开始时间', itemRender: { name: 'VxeDatePicker' } },
          { field: 'end', title: '结束时间', itemRender: { name: 'VxeDatePicker' } },
          {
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
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 86 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 80 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 72 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 93 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 88 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 85 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 98 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 99 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 90 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 93 }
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
