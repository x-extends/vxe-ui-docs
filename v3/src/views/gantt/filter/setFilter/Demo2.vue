<template>
  <div>
    <vxe-button @click="changeFilters()">只修改负责人条件</vxe-button>
    <vxe-button @click="handleFilters">修改并触发负责人筛选</vxe-button>
    <vxe-button @click="handleClearEvent">清除筛选</vxe-button>
    <vxe-gantt
      ref="ganttRef"
      v-bind="ganttOptions"
      @filter-change="filterChangeEvent"
      @clear-all-filter="clearAllFilterEvent">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableDefines } from 'vxe-table'

import { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  num: string
  num2: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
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
      loading: false,
      height: 300,
      filterConfig: {
        remote: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        {
          field: 'responsibleBy',
          title: '负责人',
          filters: [
            { label: '开发工程师', value: '开发工程师' },
            { label: '测试工程师', value: '测试工程师' },
            { label: '产品经理', value: '产品经理' },
            { label: '设计师', value: '设计师' }
          ]
        },
        {
          field: 'progress',
          title: '进度',
          filters: [
            { label: '35%', value: 35 },
            { label: '50%', value: 50 },
            { label: '70%', value: 70 },
            { label: '90%', value: 90 }
          ]
        }
      ],
      data: []
    }

    return {
      ganttOptions
    }
  },
  methods: {
    findList (filterList?: VxeTableDefines.FilterCheckedParams<RowVO>[]) {
      this.ganttOptions.loading = true
      // 模拟接口
      return new Promise<RowVO[]>(resolve => {
        setTimeout(() => {
          this.ganttOptions.loading = false
          const mockList = [
            { id: 10001, title: '项目立项', responsibleBy: '开发工程师', num: '3.8', num2: '3.8', start: '2024-03-01', end: '2024-03-05', progress: 35 },
            { id: 10002, title: '需求确认', responsibleBy: '测试工程师', num: '511', num2: '511', start: '2024-03-01', end: '2024-03-05', progress: 50 },
            { id: 10003, title: '方案评审', responsibleBy: '产品经理', num: '12.8', num2: '12.8', start: '2024-03-01', end: '2024-03-05', progress: 70 },
            { id: 10004, title: '方案设计', responsibleBy: '设计师', num: '103', num2: '103', start: '2024-03-01', end: '2024-03-05', progress: 90 },
            { id: 10005, title: '界面设计', responsibleBy: '开发工程师', num: '56', num2: '56', start: '2024-03-01', end: '2024-03-05', progress: 35 },
            { id: 10006, title: '前端实现', responsibleBy: '设计师', num: '49', num2: '49', start: '2024-03-01', end: '2024-03-05', progress: 50 },
            { id: 10007, title: '后端实现', responsibleBy: '测试工程师', num: '400.9', num2: '400.9', start: '2024-03-01', end: '2024-03-05', progress: 70 },
            { id: 10008, title: '接口联调', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 90 }
          ]
          if (filterList && filterList.length) {
            const queryFilerMaps: Record<string, any[]> = {
              responsibleBy: [],
              progress: []
            }
            filterList.forEach(item => {
              if (queryFilerMaps[item.field]) {
                queryFilerMaps[item.field] = item.values
              }
            })
            const rest = mockList.filter(item => {
              const { responsibleBy: responsibleValues, progress: progressValues } = queryFilerMaps
              return responsibleValues.includes(item.responsibleBy) && (!progressValues.length || progressValues.includes(item.progress))
            })
            this.ganttOptions.data = rest
            resolve(rest)
          } else {
            this.ganttOptions.data = mockList
            resolve(mockList)
          }
        }, 300)
      })
    },
    filterChangeEvent ({ filterList }) {
      this.findList(filterList)
    },
    clearAllFilterEvent ({ filterList }) {
      this.findList(filterList)
    },
    changeFilters () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        // 修改筛选选项，调用该方法不会触发任何事件
        $gantt.setFilter('responsibleBy', [
          { label: '开发工程师', value: '开发工程师', checked: false },
          { label: '测试工程师', value: '测试工程师', checked: true },
          { label: '产品经理', value: '产品经理', checked: false },
          { label: '设计师', value: '设计师', checked: false }
        ])
      }
    },
    handleFilters ({ $event }) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        // 修改筛选选项，调用该方法会触自动触发 filter-change 事件
        $gantt.setFilterByEvent($event, 'responsibleBy', [
          { label: '开发工程师', value: '开发工程师', checked: false },
          { label: '测试工程师', value: '测试工程师', checked: true },
          { label: '产品经理', value: '产品经理', checked: false },
          { label: '设计师', value: '设计师', checked: false }
        ])
      }
    },
    handleClearEvent ({ $event }) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        // 多列筛选模式，清除筛选，调用该方法会自动触发 clear-all-filter 事件
        $gantt.clearFilterByEvent($event)
      }
    }
  },
  created () {
    this.findList()
  }
})
</script>
