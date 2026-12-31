<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.title"></vxe-input>
      </template>
      <template #default_name="{ row }">
        <span>{{ row.title }}</span>
      </template>

      <template #region_edit="{ row }">
        <vxe-tree-select v-model="row.region" :options="regionOptions" show-radio></vxe-tree-select>
      </template>
      <template #region_default="{ row }">
        <span>{{ formatRegionLabel(row.region) }}</span>
      </template>
      <template #regionList_edit="{ row }">
        <vxe-tree-select v-model="row.regionList" :options="regionListOptions" multiple show-checkbox></vxe-tree-select>
      </template>
      <template #regionList_default="{ row }">
        <span>{{ formatRegionListLabel(row.regionList) }}</span>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeTreeSelectPropTypes } from 'vxe-pc-ui'
import XEUtils from 'xe-utils'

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
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200, editRender: { autoFocus: 'input' }, slots: { edit: 'edit_name', default: 'default_name' } },
        { field: 'region', title: '下拉树单选', width: 200, editRender: {}, slots: { edit: 'region_edit', default: 'region_default' } },
        { field: 'regionList', title: '下拉树多选', width: 200, editRender: {}, slots: { edit: 'regionList_edit', default: 'regionList_default' } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', region: '', regionList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', region: '2-1', regionList: ['1-2', '2-1'], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', region: '', regionList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    const regionOptions: VxeTreeSelectPropTypes.Options = [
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

    const regionListOptions: VxeTreeSelectPropTypes.Options = [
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

    return {
      ganttOptions,
      regionOptions,
      regionListOptions
    }
  },
  methods: {
    formatRegionLabel (val: string) {
      const rest = XEUtils.findTree(this.regionOptions, item => item.value === val, { children: 'children' })
      return rest ? rest.item.label : val
    },
    formatRegionListLabel (vals: string[]) {
      if (vals) {
        return vals.map(val => {
          const rest = XEUtils.findTree(this.regionListOptions, item => item.value === val, { children: 'children' })
          return rest ? rest.item.label : val
        }).join(',')
      }
      return ''
    }
  }
})
</script>
