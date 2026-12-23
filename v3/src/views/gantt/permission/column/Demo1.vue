<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #action>
        <vxe-button mode="text" status="error">删除</vxe-button>
      </template>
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
      height: 400,
      rowConfig: {
        isCurrent: true
      },
      columnConfig: {
        resizable: true
      },
      toolbarConfig: {
        custom: true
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
        { type: 'checkbox', field: 'checkbox', width: 60 },
        { type: 'seq', width: 60 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', permissionCode: 'UserManagePage' },
        { field: 'end', title: '结束时间（无权限显示）', permissionCode: 'UserDownloadPage' },
        { field: 'progress', title: '进度' },
        { field: 'action', title: '操作（无权限显示）', width: 100, permissionCode: 'CopyUserBtn1', slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 86 },
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 82 },
        { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 93 },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 76 },
        { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 74 },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 88 },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 81 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 95 },
        { id: 10009, title: '测试用例编制', start: '2024-03-19', end: '2024-03-20', progress: 89 },
        { id: 10010, title: '上线部署', start: '2024-03-12', end: '2024-03-20', progress: 84 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
