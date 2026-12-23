<template>
  <div>
    <vxe-button status="primary" @click="updateWidth('name', 200)">设置 name=200</vxe-button>
    <vxe-button status="primary" @click="updateWidth('name', 400)">设置 name=400</vxe-button>
    <vxe-button status="success" @click="getWidth('name')">获取 name</vxe-button>
    <vxe-button status="success" @click="getWidth('address')">获取 address</vxe-button>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGanttProps, VxeGanttInstance } from 'vxe-gantt'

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
      border: true,
      taskConfig: {
        titleField: 'name'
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
      rowConfig: {
        keyField: 'id'
      },
      columnConfig: {
        resizable: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'time', title: '时间' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    updateWidth (field: string, width: number) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.setColumnWidth(field, width)
      }
    },
    getWidth (field: string) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        VxeUI.modal.message({
          title: '获取列宽',
          content: `宽度：${$gantt.getColumnWidth(field)}px`
        })
      }
    }
  }
})
</script>
