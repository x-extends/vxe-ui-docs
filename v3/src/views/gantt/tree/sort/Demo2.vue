<template>
  <div>
    <vxe-gantt v-bind="ganttOptions" @sort-change="sortChangeEvent"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps } from 'vxe-gantt'
import { VxeTablePropTypes, VxeWithRequired } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  parentId: number | null
  type: string
  size: number
  date: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'data'> = {
      height: 500,
      loading: false,
      sortConfig: { remote: true },
      treeConfig: { childrenField: 'children' },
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
        { field: 'id', title: 'ID', width: 80 },
        { field: 'title', title: '名称', treeNode: true },
        { field: 'size', title: '工作量', width: 140 },
        { field: 'type', title: '任务类型', width: 140 },
        { field: 'date', title: '修改日期', width: 260, sortable: true }
      ],
      data: []
    }

    return {
      ganttOptions
    }
  },
  mounted () {
    this.findList()
  },
  methods: {
    // 模拟后台接口
    findList (order?: VxeTablePropTypes.SortOrder) {
      this.ganttOptions.loading = true
      setTimeout(() => {
        this.ganttOptions.loading = false
        // 将有关联的列表转成树结构
        const mockData = [
          { id: 1000, parentId: null, title: '原型设计', type: '设计', size: 1024, date: '2020-08-01', start: '2020-08-01', end: '2020-08-08', progress: 71 },
          { id: 1005, parentId: 1000, title: '项目立项', type: '评审', size: 0, date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
          { id: 24300, parentId: 1000, title: '需求确认', type: '部署', size: 1024, date: '2020-03-01', start: '2020-03-01', end: '2020-03-08', progress: 71 },
          { id: 20045, parentId: null, title: '数据库设计', type: '开发', size: 600, date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
          { id: 20046, parentId: 20045, title: '数据迁移', type: '开发', size: 55, date: '2021-04-23', start: '2021-04-23', end: '2021-04-30', progress: 93 },
          { id: 26897, parentId: 1000, title: '方案评审', type: '部署', size: 1024, date: '2020-03-01', start: '2020-03-01', end: '2020-03-08', progress: 71 },
          { id: 20146, parentId: 26897, title: 'test ab44c4', type: '开发', size: 67, date: '2021-04-22', start: '2021-04-22', end: '2021-04-29', progress: 92 },
          { id: 20356, parentId: 26897, title: '环境搭建', type: '开发', size: 55, date: '2021-05-23', start: '2021-05-23', end: '2021-05-30', progress: 93 },
          { id: 10053, parentId: null, title: '文档整理', type: '部署', size: 0, date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
          { id: 24330, parentId: 10053, title: '安全测试', type: '文档', size: 25, date: '2021-10-01', start: '2021-10-01', end: '2021-10-08', progress: 71 },
          { id: 21011, parentId: 24330, title: '方案设计', type: '审查', size: 512, date: '2020-01-01', start: '2020-01-01', end: '2020-01-08', progress: 71 },
          { id: 22200, parentId: 10053, title: '界面设计', type: '联调', size: 1024, date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 },
          { id: 22201, parentId: 22200, title: '前端实现', type: '设计', size: 34, date: '2021-07-01', start: '2021-07-01', end: '2021-07-08', progress: 71 },
          { id: 22266, parentId: 22200, title: '后端实现', type: '设计', size: 34, date: '2021-07-22', start: '2021-07-22', end: '2021-07-29', progress: 92 },
          { id: 22277, parentId: 22200, title: '接口联调', type: '设计', size: 5, date: '2021-07-15', start: '2021-07-15', end: '2021-07-22', progress: 85 },
          { id: 22886, parentId: 22200, title: '测试用例编制', type: '设计', size: 1, date: '2021-01-22', start: '2021-01-22', end: '2021-01-29', progress: 92 },
          { id: 23666, parentId: null, title: '功能测试', type: '测试', size: 2048, date: '2020-11-01', start: '2020-11-01', end: '2020-11-08', progress: 71 },
          { id: 24555, parentId: null, title: '性能优化', type: '部署', size: 224, date: '2020-10-01', start: '2020-10-01', end: '2020-10-08', progress: 71 }
        ]
        if (order === 'asc') {
          this.ganttOptions.data = XEUtils.toArrayTree(mockData, { key: 'id', parentKey: 'parentId', sortKey: 'date', reverse: false })
        } else if (order === 'desc') {
          this.ganttOptions.data = XEUtils.toArrayTree(mockData, { key: 'id', parentKey: 'parentId', sortKey: 'date', reverse: true })
        } else {
          this.ganttOptions.data = XEUtils.toArrayTree(mockData, { key: 'id', parentKey: 'parentId' })
        }
      }, 300)
    },
    sortChangeEvent ({ order }: any) {
      this.findList(order)
    }
  }
})
</script>
