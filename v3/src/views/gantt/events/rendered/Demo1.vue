<template>
  <div>
    <vxe-button status="primary" @click="loadList(3)">加载3条</vxe-button>
    <vxe-button status="primary" @click="loadList(0)">加载0条</vxe-button>

    <vxe-gantt
      v-bind="ganttOptions"
      @ready="readyEvent"
      @data-change="dataChangeEvent"
      @init-rendered="initRenderedEvent"
      @data-rendered="dataRenderedEvent">
    </vxe-gantt>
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
    const allList: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 }
    ]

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
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: allList
    }

    return {
      ganttOptions,
      allList
    }
  },
  methods: {
    loadList (size: number) {
      this.ganttOptions.data = this.allList.slice(0, size)
    },
    readyEvent () {
      console.log('ready 表格准备就绪')
    },
    dataChangeEvent () {
      console.log('data-change 数据列表发生改变')
    },
    initRenderedEvent () {
      console.log('init-rendered 数据列表被赋值并首次渲染完成')
    },
    dataRenderedEvent () {
      console.log('data-rendered 数据列表被赋值并渲染完成')
    }
  }
})
</script>
