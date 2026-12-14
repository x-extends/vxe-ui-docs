<template>
  <div>
    <vxe-gantt v-bind="ganttOptions" @toolbar-button-click="toolbarButtonClickEvent"></vxe-gantt>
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
      showOverflow: true,
      height: 400,
      toolbarConfig: {
        buttons: [
          { name: '新增', code: 'myAdd', status: 'primary' },
          { name: '删除', code: 'myDel', status: 'error' },
          { name: '保存', code: 'mySave', status: 'success' }
        ]
      },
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
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 77 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 88 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 96 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 84 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 87 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 72 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 96 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 86 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 72 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 87 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    toolbarButtonClickEvent (params) {
      console.log(params.code)
    }
  }
})
</script>
