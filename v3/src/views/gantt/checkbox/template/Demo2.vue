<template>
  <div>
    <vxe-button @click="selectRowEvent(ganttOptions.data[8], true)">选中测试用例编制</vxe-button>
    <vxe-button @click="selectRowEvent(ganttOptions.data[8], false)">取消选中测试用例编制</vxe-button>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions">
      <template #checkbox_header="{ checked, indeterminate }">
        <span class="custom-checkbox" @click.stop="toggleAllCheckboxEvent">
          <i v-if="indeterminate" class="vxe-icon-square-minus"></i>
          <i v-else-if="checked" class="vxe-icon-checkbox-checked"></i>
          <i v-else class="vxe-icon-checkbox-unchecked"></i>
          <span style="color: red;">全选</span>
        </span>
      </template>

      <template #checkbox_cell="{ row, checked, indeterminate, disabled}">
        <span class="custom-checkbox" @click.stop="toggleCheckboxEvent(row, disabled)">
          <i v-if="indeterminate" :class="disabled ? 'vxe-icon-square-minus-fill' : 'vxe-icon-square-minus'"></i>
          <i v-else-if="checked" :class="disabled ? 'vxe-icon-square-checked-fill': 'vxe-icon-checkbox-checked'"></i>
          <i v-else-if="disabled" class="vxe-icon-square-fill"></i>
          <i v-else class="vxe-icon-checkbox-unchecked"></i>
          <span style="color: red;">{{ row.title }}</span>
        </span>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttInstance, VxeGanttProps, VxeWithRequired } from 'vxe-gantt'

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
        keyField: 'id',
        isHover: true
      },
      treeConfig: {
        transform: true,
        rowField: 'id',
        parentField: 'parentId'
      },
      checkboxConfig: {
        labelField: 'name',
        checkMethod ({ row }) {
          return ![20045, 23671, 24566, 23666].includes(row.id)
        }
      },
      columns: [
        { type: 'checkbox', title: 'All', minWidth: 300, treeNode: true, slots: { header: 'checkbox_header', checkbox: 'checkbox_cell' } },
        { field: 'size', title: '工作量' },
        { field: 'type', title: '任务类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 10000, parentId: null, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '设计', size: 1024, date: '2020-08-01' },
        { id: 10050, parentId: null, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '评审', size: 0, date: '2021-04-01' },
        { id: 24300, parentId: 10050, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '部署', size: 1024, date: '2020-03-01' },
        { id: 20045, parentId: 24300, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '开发', size: 600, date: '2021-04-01' },
        { id: 10053, parentId: 24300, title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '部署', size: 0, date: '2021-04-01' },
        { id: 24330, parentId: 10053, title: '前端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '文档', size: 25, date: '2021-10-01' },
        { id: 21011, parentId: 10053, title: '后端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '审查', size: 512, date: '2020-01-01' },
        { id: 22200, parentId: 10053, title: '接口联调', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 23666, parentId: null, title: '测试用例编制', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '测试', size: 2048, date: '2020-11-01' },
        { id: 23677, parentId: 23666, title: '功能测试', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 23671, parentId: 23677, title: '性能优化', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 500, date: '2021-06-01' },
        { id: 23672, parentId: 23677, title: '功能验收', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '审查', size: 1024, date: '2021-08-01' },
        { id: 23688, parentId: 23666, title: '上线部署', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '文档', size: 400, date: '2021-06-01' },
        { id: 23681, parentId: 23688, title: '文档整理', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-07-01' },
        { id: 23682, parentId: 23688, title: '环境搭建', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '开发', size: 1024, date: '2021-06-01' },
        { id: 24555, parentId: null, title: '数据迁移', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '部署', size: 224, date: '2020-10-01' },
        { id: 24566, parentId: 24555, title: '代码审查', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 24577, parentId: null, title: '原型设计', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 25100, parentId: 24577, title: '数据库设计', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '部署', size: 224, date: '2020-10-01' },
        { id: 25120, parentId: 25100, title: '安全测试', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 300, date: '2021-06-01' },
        { id: 25111, parentId: 25100, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '测试', size: 2048, date: '2021-06-01' }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    toggleAllCheckboxEvent  () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        // 默认强制勾选子级
        // $gantt.toggleAllCheckboxRow()

        // 高级用法：如果设置 force=false，则不强制设置子级，会自动根据设置的规则来决定是否勾选
        $gantt.toggleAllCheckboxRow({
          force: false
        })
      }
    },
    toggleCheckboxEvent  (row: RowVO, disabled: boolean) {
      if (disabled) {
        return
      }
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        // 默认强制勾选子级
        // $gantt.toggleCheckboxRow(row)

        // 高级用法：如果设置 force=false，则不强制设置子级，会自动根据设置的规则来决定是否勾选
        $gantt.toggleCheckboxRow(row, {
          force: false
        })
      }
    },
    selectRowEvent  (row: RowVO, checked: boolean) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        // 默认强制勾选子级
        $gantt.setCheckboxRow(row, checked)

        // 高级用法：如果设置 force=false，则不强制设置子级，会自动根据设置的规则来决定是否勾选
        // $gantt.setCheckboxRow(row, {
        //   checked: checked,
        //   force: false
        // })
      }
    }
  }
})
</script>
