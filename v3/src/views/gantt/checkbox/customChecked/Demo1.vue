<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #checked1_header>
        <vxe-checkbox v-model="isAllChecked1" :indeterminate="isIndeterminate1" @change="changeAll1Event"></vxe-checkbox>
      </template>
      <template #checked1_default="{ row }">
        <vxe-checkbox v-model="row.checked1" @change="updateChecked1State"></vxe-checkbox>
      </template>

      <template #checked2_header>
        <vxe-checkbox v-model="isAllChecked2" :indeterminate="isIndeterminate2" @change="changeAll2Event"></vxe-checkbox>
      </template>
      <template #checked2_default="{ row }">
        <vxe-checkbox v-model="row.checked2" @change="updateChecked2State"></vxe-checkbox>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  checked1: boolean
  checked2: boolean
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
      height: 500,
      rowConfig: {
        keyField: 'id',
        isHover: true
      },
      columns: [
        { field: 'checked1', title: '', width: 60, slots: { header: 'checked1_header', default: 'checked1_default' } },
        { field: 'title', title: '任务名称' },
        { field: 'checked2', title: '', width: 60, slots: { header: 'checked2_header', default: 'checked2_default' } },
        { field: 'responsibleBy', title: '负责人' }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', checked1: false, checked2: false },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', checked1: false, checked2: false },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', checked1: false, checked2: false },
        { id: 10004, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师', checked1: false, checked2: false },
        { id: 10005, title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', checked1: false, checked2: false },
        { id: 10006, title: '前端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师', checked1: false, checked2: false },
        { id: 10007, title: '后端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', checked1: false, checked2: false },
        { id: 10008, title: '接口联调', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师', checked1: false, checked2: false },
        { id: 10009, title: '测试用例编制', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', checked1: false, checked2: false },
        { id: 10010, title: '功能测试', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', checked1: false, checked2: false },
        { id: 10011, title: '性能优化', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', checked1: false, checked2: false },
        { id: 10012, title: '功能验收', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', checked1: false, checked2: false },
        { id: 10013, title: '上线部署', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', checked1: false, checked2: false }
      ]
    }

    // 全选状态（true: 全选, false: 全不选）
    const isAllChecked1 = false
    const isAllChecked2 = false

    // 半选状态（true: 部分选中, false: 非部分选中）
    const isIndeterminate1 = false
    const isIndeterminate2 = false

    return {
      ganttOptions,
      isAllChecked1,
      isAllChecked2,
      isIndeterminate1,
      isIndeterminate2
    }
  },
  created () {
    // 初始化时计算一次各列的全选/半选状态
    this.updateChecked1State()
    this.updateChecked2State()
  },
  methods: {
    // 更新第一列的全选和半选状态
    updateChecked1State () {
      const data = this.ganttOptions.data || []
      const total = data.length
      if (total === 0) {
        this.isAllChecked1 = false
        this.isIndeterminate1 = false
        return
      }
      const checkedCount = data.filter(row => row.checked1).length
      this.isAllChecked1 = checkedCount === total
      this.isIndeterminate1 = checkedCount > 0 && checkedCount < total
    },
    // 更新第二列的全选和半选状态
    updateChecked2State () {
      const data = this.ganttOptions.data || []
      const total = data.length
      if (total === 0) {
        this.isAllChecked2 = false
        this.isIndeterminate2 = false
        return
      }
      const checkedCount = data.filter(row => row.checked2).length
      this.isAllChecked2 = checkedCount === total
      this.isIndeterminate2 = checkedCount > 0 && checkedCount < total
    },
    // 第一列全选/取消全选
    changeAll1Event () {
      const data = this.ganttOptions.data || []
      const newValue = this.isAllChecked1
      data.forEach(row => {
        row.checked1 = newValue
      })
      // 批量更新后同步状态
      this.updateChecked1State()
    },
    // 第二列全选/取消全选
    changeAll2Event () {
      const data = this.ganttOptions.data || []
      const newValue = this.isAllChecked2
      data.forEach(row => {
        row.checked2 = newValue
      })
      this.updateChecked2State()
    }
  }
})
</script>
