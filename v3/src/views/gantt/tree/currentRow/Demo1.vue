<template>
  <div>
    <p>
      <vxe-button @click="selectRowEvent">设置第二行选中</vxe-button>
      <vxe-button @click="clearSelectEvent">取消选中</vxe-button>
      <vxe-button @click="getCurrentEvent">获取高亮行</vxe-button>
    </p>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions" @current-row-change="currentRowChangeEvent"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'
import { VxeUI } from 'vxe-pc-ui'
import { VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  parentId: number | null
  name: string
  type: string
  size: number
  date: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'data'> = {
      border: true,
      height: 300,
      rowConfig: { isCurrent: true, isHover: true },
      treeConfig: { transform: true, rowField: 'id', parentField: 'parentId' },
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
        { type: 'seq', width: 280, treeNode: true },
        { field: 'name', title: '姓名' },
        { field: 'size', title: '尺寸' },
        { field: 'type', title: '类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 10000, parentId: null, name: 'test abc1', type: 'mp3', size: 1024, date: '2020-08-01', start: '2020-08-01', end: '2020-08-08', progress: 71 },
        { id: 10050, parentId: null, name: '李四2', type: 'mp4', size: 0, date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
        { id: 24300, parentId: 10050, name: '王五3', type: 'avi', size: 1024, date: '2020-03-01', start: '2020-03-01', end: '2020-03-08', progress: 71 },
        { id: 20045, parentId: 24300, name: 'test abc4', type: 'html', size: 600, date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
        { id: 10053, parentId: 24300, name: 'test abc96', type: 'avi', size: 0, date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
        { id: 24330, parentId: 10053, name: 'test abc5', type: 'txt', size: 25, date: '2021-10-01', start: '2021-10-01', end: '2021-10-08', progress: 71 },
        { id: 21011, parentId: 10053, name: '李四6', type: 'pdf', size: 512, date: '2020-01-01', start: '2020-01-01', end: '2020-01-08', progress: 71 },
        { id: 22200, parentId: 10053, name: '王五7', type: 'js', size: 1024, date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
        { id: 23666, parentId: null, name: '赵六8', type: 'xlsx', size: 2048, date: '2020-11-01', start: '2020-11-01', end: '2020-11-08', progress: 71 },
        { id: 23677, parentId: 23666, name: '王五7', type: 'js', size: 1024, date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
        { id: 23671, parentId: 23677, name: '王五7', type: 'js', size: 1024, date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
        { id: 23672, parentId: 23677, name: '王五7', type: 'js', size: 1024, date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
        { id: 23688, parentId: 23666, name: '王五7', type: 'js', size: 1024, date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
        { id: 23681, parentId: 23688, name: '王五7', type: 'js', size: 1024, date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
        { id: 23682, parentId: 23688, name: '王五7', type: 'js', size: 1024, date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
        { id: 24555, parentId: null, name: 'test abc9', type: 'avi', size: 224, date: '2020-10-01', start: '2020-10-01', end: '2020-10-08', progress: 71 },
        { id: 24566, parentId: 24555, name: '王五7', type: 'js', size: 1024, date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
        { id: 24577, parentId: 24555, name: '王五7', type: 'js', size: 1024, date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    selectRowEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.setCurrentRow(this.ganttOptions.data[1])
      }
    },
    clearSelectEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.clearCurrentRow()
      }
    },
    getCurrentEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        VxeUI.modal.alert(JSON.stringify($gantt.getCurrentRecord()))
      }
    },
    currentRowChangeEvent ({ rowIndex }: any) {
      console.log(`行选中事件 ${rowIndex}`)
    }
  }
})
</script>
