<template>
  <div>
    <p>
      <vxe-button @click="getTreeExpansionEvent">获取已展开</vxe-button>
      <vxe-button @click="expandAllEvent">展开所有</vxe-button>
      <vxe-button @click="clearExpandEvent">关闭所有</vxe-button>
    </p>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions" @toggle-tree-expand="toggleTreeExpandEvent"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'
import { VxeUI } from 'vxe-pc-ui'

interface RowVO {
  id: number
  type: string
  size: number
  date: string,
  start: string
  end: string
  progress: number
  children?: RowVO[]
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      columnConfig: {
        resizable: true
      },
      treeConfig: {},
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
        { field: 'title', title: '任务名称', treeNode: true },
        { field: 'size', title: '工作量' },
        { field: 'type', title: '任务类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 1000, title: '原型设计', type: '设计', size: 1024, date: '2020-08-01', start: '2020-08-01', end: '2020-08-08', progress: 71 },
        {
          id: 1005,
          title: '界面设计',
          type: '评审',
          size: 0,
          date: '2021-04-01',
          start: '2021-04-01',
          end: '2021-04-08',
          progress: 71,
          children: [
            { id: 24300, title: '项目立项', type: '部署', size: 1024, date: '2020-03-01', start: '2020-03-01', end: '2020-03-08', progress: 71 },
            { id: 20045, title: '数据库设计', type: '开发', size: 600, date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
            {
              id: 10053,
              title: '接口联调',
              type: '部署',
              size: 0,
              date: '2021-04-01',
              start: '2021-04-01',
              end: '2021-04-08',
              progress: 71,
              children: [
                { id: 24330, title: '安全测试', type: '文档', size: 25, date: '2021-10-01', start: '2021-10-01', end: '2021-10-08', progress: 71 },
                { id: 21011, title: '需求确认', type: '审查', size: 512, date: '2020-01-01', start: '2020-01-01', end: '2020-01-08', progress: 71 },
                { id: 22200, title: '方案评审', type: '联调', size: 1024, date: '2021-06-01', start: '2021-06-01', end: '2021-06-08', progress: 71 }
              ]
            }
          ]
        },
        { id: 23666, title: '方案设计', type: '测试', size: 2048, date: '2020-11-01', start: '2020-11-01', end: '2020-11-08', progress: 71 },
        { id: 24555, title: '性能优化', type: '部署', size: 224, date: '2020-10-01', start: '2020-10-01', end: '2020-10-08', progress: 71 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    getTreeExpansionEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        const treeExpandRecords = $gantt.getTreeExpandRecords()
        VxeUI.modal.alert(treeExpandRecords.length)
      }
    },
    expandAllEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.setAllTreeExpand(true)
      }
    },
    clearExpandEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.clearTreeExpand()
      }
    },
    toggleTreeExpandEvent (params: any) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        const { row, expanded } = params
        console.log('节点展开事件', expanded, '获取父节点：', $gantt.getParentRow(row))
      }
    }
  }
})
</script>
