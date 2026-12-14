<template>
  <div>
    <p>
      <vxe-button @click="selectCurrentEvent">设置第二行选中</vxe-button>
      <vxe-button @click="clearSelectEvent">取消选中</vxe-button>
      <vxe-button @click="getCurrentEvent">获取高亮行</vxe-button>
    </p>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions" v-on="ganttEvents"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import { VxeGanttInstance, VxeGanttProps, VxeGanttListeners } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

const ganttRef = ref<VxeGanttInstance<RowVO>>()

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  height: 300,
  rowConfig: {
    isCurrent: true,
    isHover: true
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
    { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 75 },
    { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 82 },
    { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 91 },
    { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 74 },
    { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 96 },
    { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 83 },
    { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 93 },
    { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 83 },
    { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 72 },
    { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 82 }
  ]
})

const ganttEvents: VxeGanttListeners<RowVO> = {
  currentRowChange ({ rowIndex }) {
    console.log(`行选中事件 ${rowIndex}`)
  }
}

const selectCurrentEvent = () => {
  const $gantt = ganttRef.value
  if ($gantt && ganttOptions.data) {
    $gantt.setCurrentRow(ganttOptions.data[1])
  }
}

const clearSelectEvent = () => {
  const $gantt = ganttRef.value
  if ($gantt) {
    $gantt.clearCurrentRow()
  }
}

const getCurrentEvent = () => {
  const $gantt = ganttRef.value
  if ($gantt) {
    VxeUI.modal.alert(JSON.stringify($gantt.getCurrentRecord()))
  }
}
</script>
