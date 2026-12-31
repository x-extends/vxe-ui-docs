<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  region: string
  regionList: string[]
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const regionFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeTreeSelect',
      props: {
        showRadio: true,
        clearable: true
      },
      options: []
    }

    const regionCellRRender: VxeColumnPropTypes.CellRender = {
      name: 'FormatTreeSelect',
      options: []
    }

    const regionListFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeTreeSelect',
      props: {
        multiple: true,
        showCheckbox: true,
        clearable: true
      },
      options: []
    }

    const regionListCellRRender: VxeColumnPropTypes.CellRender = {
      name: 'FormatTreeSelect',
      options: []
    }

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
      height: 400,
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        { field: 'title', title: '任务名称' },
        { field: 'responsibleBy', title: '负责人' },
        { field: 'region', title: '下拉树单选', width: 200, filterRender: regionFilterRender, cellRender: regionCellRRender },
        { field: 'regionList', title: '下拉树多选', width: 200, filterRender: regionListFilterRender, cellRender: regionListCellRRender }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', region: '1-1', regionList: ['1-1', '1-2'], start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', region: '1', regionList: ['1-2', '2-1'], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', region: '2-2', regionList: ['2-2'], start: '2024-03-01', end: '2024-03-05', progress: 70 }
      ]
    }

    return {
      regionFilterRender,
      regionCellRRender,
      regionListFilterRender,
      regionListCellRRender,
      ganttOptions
    }
  },
  mounted () {
    this.loadOptions()
  },
  methods: {
    loadOptions () {
      const regioData = [
        {
          label: '广东省',
          value: '1',
          children: [
            { label: '深圳市', value: '1-1' },
            { label: '广州市', value: '1-2' }
          ]
        },
        {
          label: '北京',
          value: '2',
          children: [
            { label: '东城区', value: '2-1' },
            { label: '西城区', value: '2-2' }
          ]
        }
      ]
      this.regionFilterRender.options = regioData
      this.regionCellRRender.options = regioData
      this.regionListFilterRender.options = regioData
      this.regionListCellRRender.options = regioData
    }
  }
})
</script>
