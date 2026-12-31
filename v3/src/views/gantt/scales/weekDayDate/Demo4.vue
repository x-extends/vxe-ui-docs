<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps } from 'vxe-gantt'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
  owner: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      height: 300,
      loading: false,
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
        scales: [
          { type: 'week', startDay: 4 },
          { type: 'day' },
          { type: 'date' }
        ],
        tableStyle: {
          width: 320
        }
      },
      columns: [
        { field: 'title', title: '任务名称', width: 120 },
        { field: 'owner', title: '负责人', width: 100 },
        { field: 'start', title: '开始时间', width: 160 },
        { field: 'end', title: '结束时间', width: 160 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 76, owner: '项目经理' },
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 96, owner: '测试工程师' },
        { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 82, owner: '前端工程师' },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 99, owner: '前端工程师' },
        { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 75, owner: '运维工程师' },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 73, owner: '产品经理' },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 98, owner: '后端工程师' },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 100, owner: '测试工程师' },
        { id: 10009, title: '测试用例编制', start: '2024-03-19', end: '2024-03-20', progress: 82, owner: '后端工程师' },
        { id: 10010, title: '功能验收', start: '2024-03-12', end: '2024-03-20', progress: 83, owner: '运维工程师' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
