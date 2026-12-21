<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      showOverflow: false,
      height: 400,
      cellConfig: {
        maxHeight: 100
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '列头自动换行列头自动换行行列头自动换行', width: 120 },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-04', progress: 10 },
        { id: 10002, name: '内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行 内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行', role: '设计师', sex: '女', age: 22, address: '广州市天河区', start: '2024-03-03', end: '2024-03-08', progress: 17 },
        { id: 10003, name: '王五3', role: '产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理产品经理 产品经理 产品经理', sex: '男', age: 32, address: '上海市浦东新区', start: '2024-03-05', end: '2024-03-12', progress: 24 },
        { id: 10004, name: '赵六4', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区', start: '2024-03-07', end: '2024-03-16', progress: 31 },
        { id: 10005, name: '内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行 内容自动换行内容自动换行内容自动换行内容自动换行自动换行内容自动换行自动换行内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行自动换行内容自动换行自动换行内容自动换行', role: '设计师', sex: '女', age: 22, address: '广州市天河区', start: '2024-03-09', end: '2024-03-20', progress: 38 },
        { id: 10006, name: '王五3', role: '开发工程师开发工程师开发工程师开发工程师 开发工程师开发工程师 开发工程师开发工程师开发工程师开发工程师 开发工程师开发工程师 开发工程师开发工程师 开发工程师开发工程师 开发工程师开发工程师', sex: '男', age: 32, address: '上海市浦东新区', start: '2024-03-11', end: '2024-03-24', progress: 45 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
