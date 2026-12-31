<template>
  <div>
    <vxe-button status="primary" @click="listToGroup('date')">按时间分组</vxe-button>
    <vxe-button status="primary" @click="listToGroup('type')">按类型分组</vxe-button>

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
  type: string
  size: string
  date: string
  start: string
  end: string
  progress: number
  children?: RowVO[]
  title: string
}

const allList = [
  { id: 10000, parentId: null, title: '项目立项', type: '设计', size: '1024', date: '2020-08-01', start: '2020-08-01', end: '2020-08-08', progress: 71 },
  { id: 10050, parentId: null, title: '需求确认', type: '评审', size: '0', date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
  { id: 24300, parentId: null, title: '方案评审', type: '部署', size: '1024', date: '2020-03-01', start: '2020-03-01', end: '2020-03-08', progress: 71 },
  { id: 20045, parentId: null, title: '方案设计', type: '开发', size: '600', date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
  { id: 10053, parentId: null, title: '界面设计', type: '部署', size: '0', date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
  { id: 24330, parentId: null, title: '前端实现', type: '文档', size: '25', date: '2021-10-01', start: '2021-10-01', end: '2021-10-08', progress: 71 },
  { id: 21011, parentId: null, title: '后端实现', type: '审查', size: '512', date: '2020-01-01', start: '2020-01-01', end: '2020-01-08', progress: 71 },
  { id: 22200, parentId: null, title: '接口联调', type: '联调', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23666, parentId: null, title: '测试用例编制', type: '测试', size: '2048', date: '2020-11-01', start: '2020-11-01', end: '2020-11-08', progress: 71 },
  { id: 23677, parentId: null, title: '功能测试', type: '联调', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23671, parentId: null, title: '性能优化', type: '联调', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23672, parentId: null, title: '功能验收', type: '联调', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23688, parentId: null, title: '上线部署', type: '联调', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23681, parentId: null, title: '文档整理', type: '联调', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 23682, parentId: null, title: '环境搭建', type: '联调', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 24555, parentId: null, title: '数据迁移', type: '部署', size: '224', date: '2020-10-01', start: '2020-10-01', end: '2020-10-08', progress: 71 },
  { id: 24566, parentId: null, title: '代码审查', type: '联调', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
  { id: 24577, parentId: null, title: '原型设计', type: '联调', size: '1024', date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 }
]

const allColumns: VxeGanttProps<RowVO>['columns'] = [
  { field: 'title', title: '任务名称', treeNode: true },
  { field: 'size', title: '工作量' },
  { field: 'type', title: '任务类型' },
  { field: 'date', title: '日期' }
]

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'treeConfig'> = {
      height: 400,
      border: 'inner',
      loading: false,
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
      columns: [],
      data: allList
    }

    return {
      ganttOptions,
      idKey: 1
    }
  },
  methods: {
    handleGroupByField  (list: RowVO[], field: string) {
      const result: RowVO[] = []
      XEUtils.each(XEUtils.groupBy(list, field), (childList, field) => {
        result.push({
          id: this.idKey++,
          parentId: null,
          title: field,
          type: '',
          size: '',
          date: '',
          start: '2024-03-01',
          end: '2024-03-02',
          progress: 0,
          children: childList
        })
      })
      return XEUtils.toTreeArray(result, { key: 'id', parentKey: 'parentId', children: 'children' })
    },
    listToGroup  (field?: string) {
      this.ganttOptions.columns = allColumns.filter(conf => conf.field !== field)
      this.ganttOptions.data = []
      this.ganttOptions.loading = true
      setTimeout(() => {
        if (field) {
          this.ganttOptions.treeConfig.transform = true
          this.ganttOptions.data = this.handleGroupByField(allList, field)
        } else {
          this.ganttOptions.treeConfig.transform = false
          this.ganttOptions.data = allList
        }
        this.ganttOptions.loading = false
      }, 200)
    }
  },
  created () {
    this.listToGroup('date')
  }
})
</script>
