<template>
  <div>
    <vxe-button status="primary" @click="loadList1Event">修改1</vxe-button>
    <vxe-button status="primary" @click="loadList2Event">修改2</vxe-button>
    <vxe-button status="primary" @click="loadList3Event">修改3</vxe-button>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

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
      height: 300,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: []
    }

    return {
      ganttOptions
    }
  },
  methods: {
    loadList1Event () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.loadData([
          { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-04', progress: 10 },
          { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 26, address: '上海市浦东新区', start: '2024-03-03', end: '2024-03-08', progress: 17 },
          { id: 10010, name: '李四10', role: '开发工程师', sex: '男', age: 38, address: '上海市浦东新区', start: '2024-03-05', end: '2024-03-12', progress: 24 },
          { id: 10011, name: '王五11', role: '测试工程师', sex: '女', age: 29, address: '上海市浦东新区', start: '2024-03-07', end: '2024-03-16', progress: 31 },
          { id: 10012, name: '赵六12', role: '开发工程师', sex: '男', age: 27, address: '上海市浦东新区', start: '2024-03-09', end: '2024-03-20', progress: 38 }
        ])
      }
    },
    loadList2Event () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.loadData([
          { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', start: '2024-03-11', end: '2024-03-24', progress: 45 },
          { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区', start: '2024-03-13', end: '2024-03-28', progress: 52 },
          { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区', start: '2024-03-15', end: '2024-04-01', progress: 59 },
          { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区', start: '2024-03-17', end: '2024-04-05', progress: 66 },
          { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区', start: '2024-03-19', end: '2024-04-09', progress: 73 },
          { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区', start: '2024-03-21', end: '2024-04-13', progress: 80 },
          { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 26, address: '上海市浦东新区', start: '2024-03-23', end: '2024-04-17', progress: 87 },
          { id: 10010, name: '李四10', role: '开发工程师', sex: '男', age: 38, address: '上海市浦东新区', start: '2024-03-25', end: '2024-04-21', progress: 94 },
          { id: 10011, name: '王五11', role: '测试工程师', sex: '女', age: 29, address: '上海市浦东新区', start: '2024-03-27', end: '2024-04-25', progress: 11 },
          { id: 10012, name: '赵六12', role: '开发工程师', sex: '男', age: 27, address: '上海市浦东新区', start: '2024-03-29', end: '2024-04-29', progress: 18 },
          { id: 10013, name: '张三13', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区', start: '2024-04-01', end: '2024-05-03', progress: 25 },
          { id: 10014, name: '李四14', role: '开发工程师', sex: '男', age: 34, address: '上海市浦东新区', start: '2024-04-03', end: '2024-05-07', progress: 32 }
        ])
      }
    },
    loadList3Event () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.loadData([
          { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', start: '2024-04-05', end: '2024-05-11', progress: 39 },
          { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', start: '2024-04-07', end: '2024-05-15', progress: 46 },
          { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', start: '2024-04-09', end: '2024-05-19', progress: 53 },
          { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-04', progress: 60 },
          { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区', start: '2024-03-03', end: '2024-03-08', progress: 67 },
          { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区', start: '2024-03-05', end: '2024-03-12', progress: 74 },
          { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区', start: '2024-03-07', end: '2024-03-16', progress: 81 },
          { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区', start: '2024-03-09', end: '2024-03-20', progress: 88 },
          { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 26, address: '上海市浦东新区', start: '2024-03-11', end: '2024-03-24', progress: 95 },
          { id: 10010, name: '李四10', role: '开发工程师', sex: '男', age: 38, address: '上海市浦东新区', start: '2024-03-13', end: '2024-03-28', progress: 12 },
          { id: 10011, name: '王五11', role: '测试工程师', sex: '女', age: 29, address: '上海市浦东新区', start: '2024-03-15', end: '2024-04-01', progress: 19 },
          { id: 10012, name: '赵六12', role: '开发工程师', sex: '男', age: 27, address: '上海市浦东新区', start: '2024-03-17', end: '2024-04-05', progress: 26 },
          { id: 10013, name: '张三13', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区', start: '2024-03-19', end: '2024-04-09', progress: 33 },
          { id: 10014, name: '李四14', role: '开发工程师', sex: '男', age: 34, address: '上海市浦东新区', start: '2024-03-21', end: '2024-04-13', progress: 40 },
          { id: 10015, name: '王五15', role: '测试工程师', sex: '男', age: 21, address: '上海市浦东新区', start: '2024-03-23', end: '2024-04-17', progress: 47 },
          { id: 10016, name: '赵六16', role: '开发工程师', sex: '女', age: 20, address: '上海市浦东新区', start: '2024-03-25', end: '2024-04-21', progress: 54 },
          { id: 10017, name: '张三17', role: '测试工程师', sex: '男', age: 31, address: '上海市浦东新区', start: '2024-03-27', end: '2024-04-25', progress: 61 },
          { id: 10018, name: '李四18', role: '开发工程师', sex: '女', age: 32, address: '上海市浦东新区', start: '2024-03-29', end: '2024-04-29', progress: 68 },
          { id: 10019, name: '王五19', role: '测试工程师', sex: '男', age: 37, address: '上海市浦东新区', start: '2024-04-01', end: '2024-05-03', progress: 75 },
          { id: 10020, name: '赵六20', role: '开发工程师', sex: '男', age: 41, address: '上海市浦东新区', start: '2024-04-03', end: '2024-05-07', progress: 82 }
        ])
      }
    }
  }
})
</script>
