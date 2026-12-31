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
  owner: string
  status: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskBarConfig: {
        showProgress: true,
        barStyle: {
          bgColor: '#f56565',
          completedBgColor: '#65c16f'
        }
      },
      columns: [
        { field: 'title', title: '任务名称' },
        { field: 'owner', title: '负责人', width: 100 },
        { field: 'status', title: '状态', width: 100 },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目立项', owner: '张伟', status: '进行中', start: '2024-03-01', end: '2024-03-04', progress: 97 },
        { id: 10002, title: '需求确认', owner: '李娜', status: '已完成', start: '2024-03-03', end: '2024-03-08', progress: 85 },
        { id: 10003, title: '方案设计', owner: '王强', status: '待处理', start: '2024-03-03', end: '2024-03-11', progress: 91 },
        { id: 10004, title: '方案评审', owner: '刘洋', status: '进行中', start: '2024-03-05', end: '2024-03-11', progress: 88 },
        { id: 10005, title: '界面设计', owner: '陈静', status: '已完成', start: '2024-03-08', end: '2024-03-15', progress: 72 },
        { id: 10006, title: '前端实现', owner: '赵敏', status: '待处理', start: '2024-03-10', end: '2024-03-21', progress: 86 },
        { id: 10007, title: '后端实现', owner: '孙磊', status: '进行中', start: '2024-03-15', end: '2024-03-24', progress: 80 },
        { id: 10008, title: '接口联调', owner: '周倩', status: '已完成', start: '2024-03-20', end: '2024-03-29', progress: 87 },
        { id: 10009, title: '测试用例编制', owner: '吴昊', status: '待处理', start: '2024-03-19', end: '2024-03-20', progress: 74 },
        { id: 10010, title: '功能验收', owner: '郑霞', status: '进行中', start: '2024-03-12', end: '2024-03-20', progress: 88 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
