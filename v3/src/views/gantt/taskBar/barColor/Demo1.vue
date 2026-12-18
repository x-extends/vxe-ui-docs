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
  name: string
  owner: string
  status: string
  start: string
  end: string
  progress: number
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
        { field: 'name', title: '任务名称' },
        { field: 'owner', title: '负责人', width: 100 },
        { field: 'status', title: '状态', width: 100 },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, owner: '张伟', status: '进行中', name: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 97 },
        { id: 10002, owner: '李娜', status: '已完成', name: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 85 },
        { id: 10003, owner: '王强', status: '待处理', name: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 91 },
        { id: 10004, owner: '刘洋', status: '进行中', name: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 88 },
        { id: 10005, owner: '陈静', status: '已完成', name: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 72 },
        { id: 10006, owner: '赵敏', status: '待处理', name: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 86 },
        { id: 10007, owner: '孙磊', status: '进行中', name: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 80 },
        { id: 10008, owner: '周倩', status: '已完成', name: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 87 },
        { id: 10009, owner: '吴昊', status: '待处理', name: '测试用例编制', start: '2024-03-19', end: '2024-03-20', progress: 74 },
        { id: 10010, owner: '郑霞', status: '进行中', name: '功能验收', start: '2024-03-12', end: '2024-03-20', progress: 88 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
