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
  parentId: number | null
  name: string
  type: string
  size: number
  date: string
  start: string
  end: string
  progress: number
  children?: RowVO[]
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      treeConfig: {
        transform: true,
        rowField: 'id',
        parentField: 'parentId',
        childrenField: 'children'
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
      virtualXConfig: {
        enabled: false
      },
      spanMethod ({ row, column }) {
        if (row.children && row.children.length) {
          if (column.type !== 'seq') {
            if (column.field === 'name') {
              return { rowspan: 1, colspan: 4 }
            }
            return { rowspan: 0, colspan: 0 }
          }
        }
        return { rowspan: 1, colspan: 1 }
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300, treeNode: true },
        { field: 'size', title: '尺寸' },
        { field: 'type', title: '类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 10000, parentId: null, name: '张三1', type: 'mp3', size: 1024, date: '2020-08-22', start: '2020-08-22', end: '2020-08-29', progress: 92 },
        { id: 10050, parentId: null, name: 'Abc2-----------------------------------占满一行--------------------------------------', type: 'mp4', size: 0, date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
        { id: 24300, parentId: 10050, name: '王五3-----------------------------------占满一行--------------------------------------', type: 'avi', size: 256, date: '2020-03-01', start: '2020-03-01', end: '2020-03-08', progress: 71 },
        { id: 20045, parentId: 24300, name: 'Abc4', type: 'html', size: 600, date: '2021-04-17', start: '2021-04-17', end: '2021-04-24', progress: 87 },
        { id: 10053, parentId: 24300, name: '张三5-----------------------------------占满一行--------------------------------------', type: 'avi', size: 0, date: '2021-04-25', start: '2021-04-25', end: '2021-05-02', progress: 70 },
        { id: 24330, parentId: 10053, name: 'Abc6', type: 'avi', size: 25, date: '2021-10-23', start: '2021-10-23', end: '2021-10-30', progress: 93 },
        { id: 21011, parentId: 10053, name: '王五7', type: 'avi', size: 512, date: '2020-01-15', start: '2020-01-15', end: '2020-01-22', progress: 85 },
        { id: 22200, parentId: 10053, name: 'Abc8', type: 'mp4', size: 1024, date: '2021-06-19', start: '2021-06-19', end: '2021-06-26', progress: 89 },
        { id: 23666, parentId: null, name: '张三9-----------------------------------占满一行--------------------------------------', type: 'mp4', size: 4086, date: '2020-11-21', start: '2020-11-21', end: '2020-11-28', progress: 91 },
        { id: 23677, parentId: 23666, name: 'Abc10----------------------------------占满一行--------------------------------------', type: 'js', size: 7226, date: '2021-06-06', start: '2021-06-06', end: '2021-06-13', progress: 76 },
        { id: 23671, parentId: 23677, name: '王五11', type: 'html', size: 8340, date: '2021-06-05', start: '2021-06-05', end: '2021-06-12', progress: 75 },
        { id: 23672, parentId: 23677, name: 'Abc12', type: 'css', size: 512, date: '2021-06-03', start: '2021-06-03', end: '2021-06-10', progress: 73 },
        { id: 23688, parentId: 23666, name: '张三13-----------------------------------占满一行--------------------------------------', type: 'mp4', size: 256, date: '2021-06-12', start: '2021-06-12', end: '2021-06-19', progress: 82 },
        { id: 23681, parentId: 23688, name: '李四14', type: 'mp3', size: 10240, date: '2021-06-11', start: '2021-06-11', end: '2021-06-18', progress: 81 },
        { id: 23682, parentId: 23688, name: 'Abc15', type: 'js', size: 4086, date: '2021-06-08', start: '2021-06-08', end: '2021-06-15', progress: 78 },
        { id: 24555, parentId: null, name: 'Abc16-----------------------------------占满一行--------------------------------------', type: 'avi', size: 224, date: '2020-10-01', start: '2020-10-01', end: '2020-10-08', progress: 71 },
        { id: 24566, parentId: 24555, name: 'Abc17', type: 'html', size: 1024, date: '2021-06-16', start: '2021-06-16', end: '2021-06-23', progress: 86 },
        { id: 24577, parentId: 24555, name: '李四18', type: 'js', size: 9600, date: '2021-06-14', start: '2021-06-14', end: '2021-06-21', progress: 84 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
