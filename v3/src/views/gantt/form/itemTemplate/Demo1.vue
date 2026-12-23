<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #titleItem="{ data }">
        <vxe-input v-model="data.title"></vxe-input>
      </template>

      <template #startItem="{ data }">
        <vxe-input v-model="data.start"></vxe-input>
      </template>

      <template #endItem="{ data }">
        <vxe-input v-model="data.end"></vxe-input>
      </template>

      <template #actionItem>
        <vxe-button status="primary" @click="searchEvent">搜索</vxe-button>
        <vxe-button @click="resetEvent">重置</vxe-button>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeWithRequired } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

const defaultData = {
  title: '',
  start: '',
  end: ''
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'formConfig'> = {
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
        data: XEUtils.clone(defaultData, true),
        items: [
          { field: 'title', title: '任务名称', span: 8, itemRender: {}, slots: { default: 'titleItem' } },
          { field: 'start', title: '开始时间', span: 8, itemRender: {}, slots: { default: 'startItem' } },
          { field: 'end', title: '结束时间', span: 8, itemRender: {}, slots: { default: 'endItem' } },
          { span: 24, align: 'center', itemRender: {}, slots: { default: 'actionItem' } }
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
    searchEvent () {
      console.log('search gantt form', this.ganttOptions.formConfig.data)
    },
    resetEvent () {
      this.ganttOptions.formConfig.data = XEUtils.clone(defaultData, true)
      console.log('reset gantt form')
    }
  }
})
</script>
