<template>
  <div>
    <vxe-button status="primary" @click="loadColumConfig">更新列配置</vxe-button>
    <vxe-button status="primary" @click="loadColumData">更新列与数据</vxe-button>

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
      loading: false,
      columns: [],
      data: []
    }

    return {
      ganttOptions
    }
  },
  methods: {
    loadColumConfig  () {
      // 模拟后台接口
      this.ganttOptions.loading = true
      setTimeout(() => {
        this.ganttOptions.columns = [
          { type: 'seq', width: 70 },
          { field: 'name', title: '姓名' },
          { field: 'role', title: '岗位' },
          { field: 'age', title: '年龄' }
        ]
        this.ganttOptions.data = []
        this.ganttOptions.loading = false
      }, 500)
    },
    loadColumData () {
      // 模拟后台接口
      this.ganttOptions.loading = true
      setTimeout(() => {
        this.ganttOptions.columns = [
          { type: 'seq', width: 70 },
          { field: 'name', title: '姓名' },
          { field: 'sex', title: '性别' },
          { field: 'age', title: '年龄' },
          { field: 'address', title: '地址', showOverflow: true }
        ]
        this.ganttOptions.data = [
          { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-04', progress: 10 },
          { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', start: '2024-03-03', end: '2024-03-08', progress: 17 },
          { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', start: '2024-03-05', end: '2024-03-12', progress: 24 },
          { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', start: '2024-03-07', end: '2024-03-16', progress: 31 }
        ]
        this.ganttOptions.loading = false
      }, 500)
    }
  }
})
</script>
