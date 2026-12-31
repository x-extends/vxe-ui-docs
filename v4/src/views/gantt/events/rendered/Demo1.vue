<template>
  <div>
    <vxe-button status="primary" @click="loadList(3)">加载3条</vxe-button>
    <vxe-button status="primary" @click="loadList(0)">加载0条</vxe-button>

    <vxe-gantt v-bind="ganttOptions" v-on="ganttEvents"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { VxeGanttProps, VxeGanttListeners } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

const allList: RowVO[] = [
  { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
  { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
  { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
  { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 }
]

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  border: true,
  taskConfig: {
    titleField: 'title'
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
    { field: 'title', title: '任务名称' }
  ],
  data: allList
})

const ganttEvents: VxeGanttListeners<RowVO> = {
  ready () {
    console.log('ready 表格准备就绪')
  },
  dataChange () {
    console.log('data-change 数据列表发生改变')
  },
  initRendered () {
    console.log('init-rendered 数据列表被赋值并首次渲染完成')
  },
  dataRendered () {
    console.log('data-rendered 数据列表被赋值并渲染完成')
  }
}

const loadList = (size: number) => {
  ganttOptions.data = allList.slice(0, size)
}
</script>
