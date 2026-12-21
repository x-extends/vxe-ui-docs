<template>
  <div>
    <vxe-button status="primary" @click="listToGroup()">取消分组</vxe-button>
    <vxe-button status="primary" @click="listToGroup(['name', 'type'])">按名称+类型分组</vxe-button>
    <vxe-button status="primary" @click="listToGroup(['type', 'date'])">按类型+时间分组</vxe-button>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeWithRequired } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  parentId: number | null
  name: string
  type: string
  size: string
  date: string
  start: string
  end: string
  progress: number
  children?: RowVO[]
}

const allList = [
  { id: 10000, parentId: null, name: '张三1', type: 'mp3', size: '1024', date: '2020-08-01', start: '2020-08-01', end: '2020-08-08', progress: 71 },
  { id: 10050, parentId: null, name: '李四2', type: 'mp4', size: '0', date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
  { id: 24300, parentId: null, name: '王五3', type: 'avi', size: '1024', date: '2020-03-01', start: '2020-03-01', end: '2020-03-08', progress: 71 },
  { id: 20045, parentId: null, name: '赵六4', type: 'html', size: '600', date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
  { id: 10053, parentId: null, name: '张三5', type: 'avi', size: '0', date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
  { id: 24330, parentId: null, name: '李四6', type: 'txt', size: '25', date: '2021-10-01', start: '2021-10-01', end: '2021-10-08', progress: 71 },
  { id: 21011, parentId: null, name: '王五7', type: 'pdf', size: '512', date: '2020-01-01', start: '2020-01-01', end: '2020-01-08', progress: 71 },
  { id: 22200, parentId: null, name: '赵六8', type: 'js', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23666, parentId: null, name: '张三9', type: 'xlsx', size: '2048', date: '2020-11-01', start: '2020-11-01', end: '2020-11-08', progress: 71 },
  { id: 23677, parentId: null, name: '张三9', type: 'js', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23671, parentId: null, name: '王五3', type: 'js', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23672, parentId: null, name: '李四6', type: 'js', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23688, parentId: null, name: '赵六8', type: 'js', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23681, parentId: null, name: '李四2', type: 'js', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23682, parentId: null, name: '赵六8', type: 'js', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 24555, parentId: null, name: '张三1', type: 'avi', size: '224', date: '2020-10-01', start: '2020-10-01', end: '2020-10-08', progress: 71 },
  { id: 24566, parentId: null, name: '李四2', type: 'js', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 24577, parentId: null, name: '张三1', type: 'js', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 }
]

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'treeConfig'> = {
      height: 400,
      border: 'inner',
      showOverflow: true,
      treeConfig: {
        transform: true,
        rowField: 'id',
        parentField: 'parentId'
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
        { field: 'name', title: '姓名', treeNode: true },
        { field: 'size', title: '尺寸' },
        { field: 'type', title: '类型' },
        { field: 'date', title: '日期' }
      ],
      data: allList
    }

    return {
      ganttOptions,
      idKey: 1
    }
  },
  methods: {
    handleGroupByField  (list: RowVO[], fields: string[]) {
      if (fields && fields.length) {
        const result: RowVO[] = []
        XEUtils.each(XEUtils.groupBy(list, fields[0]), (childList, field) => {
          result.push({
            id: this.idKey++,
            parentId: null,
            name: field,
            type: '',
            size: '',
            date: '',
            start: '2024-03-01',
            end: '2024-03-02',
            progress: 0,
            children: this.handleGroupByField(childList, fields.slice(1))
          })
        })
        return XEUtils.toTreeArray(result, { key: 'id', parentKey: 'parentId', children: 'children', clear: true })
      }
      return list
    },
    listToGroup  (fields?: string[]) {
      if (fields) {
        this.ganttOptions.treeConfig.transform = true
        this.ganttOptions.data = this.handleGroupByField(allList, fields)
      } else {
        this.ganttOptions.treeConfig.transform = false
        this.ganttOptions.data = allList
      }
    }
  }
})
</script>
