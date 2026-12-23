<template>
  <div>
    <vxe-radio-group v-model="ganttOptions.height">
      <vxe-radio-button checked-value="200" content="高度200"></vxe-radio-button>
      <vxe-radio-button checked-value="" content="不设置高度"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-radio-group v-model="customConfig.popupOptions.mode">
      <vxe-radio-button checked-value="inside" content="内部"></vxe-radio-button>
      <vxe-radio-button checked-value="outside" content="外部"></vxe-radio-button>
    </vxe-radio-group>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const customConfig: VxeTablePropTypes.CustomConfig<RowVO> & Required<Pick<VxeTablePropTypes.CustomConfig, 'popupOptions'>> = {
      popupOptions: {
        mode: 'inside'
      }
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      height: '',
      rowConfig: {
        keyField: 'id'
      },
      columnConfig: {
        resizable: true
      },
      customConfig,
      toolbarConfig: {
        custom: true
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
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 81 },
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 75 },
        { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 82 },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 79 },
        { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 80 },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 72 },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 94 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 99 },
        { id: 10009, title: '测试用例编制', start: '2024-03-19', end: '2024-03-20', progress: 83 },
        { id: 10010, title: '功能验收', start: '2024-03-12', end: '2024-03-20', progress: 78 }
      ]
    }

    return {
      ganttOptions,
      customConfig
    }
  }
})
</script>
