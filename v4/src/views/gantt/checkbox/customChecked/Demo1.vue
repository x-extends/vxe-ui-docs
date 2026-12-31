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

<script lang="ts" setup>
import { ref, reactive } from 'vue'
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

// 全选状态（true: 全选, false: 全不选）
const isAllChecked1 = ref(false)
const isAllChecked2 = ref(false)

// 半选状态（true: 部分选中, false: 非部分选中）
const isIndeterminate1 = ref(false)
const isIndeterminate2 = ref(false)

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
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
})

// 更新第一列复选框的全选和半选状态
const updateChecked1State = () => {
  const { data = [] } = ganttOptions
  const total = data.length
  if (total === 0) {
    isAllChecked1.value = false
    isIndeterminate1.value = false
    return
  }

  const checkedCount = data.filter(row => row.checked1).length
  isAllChecked1.value = checkedCount === total
  isIndeterminate1.value = checkedCount > 0 && checkedCount < total
}

// 更新第二列复选框的全选和半选状态
const updateChecked2State = () => {
  const { data = [] } = ganttOptions
  const total = data.length
  if (total === 0) {
    isAllChecked2.value = false
    isIndeterminate2.value = false
    return
  }

  const checkedCount = data.filter(row => row.checked2).length
  isAllChecked2.value = checkedCount === total
  isIndeterminate2.value = checkedCount > 0 && checkedCount < total
}

// 全选/取消全选第一列
const changeAll1Event = () => {
  const { data = [] } = ganttOptions
  const newValue = isAllChecked1.value
  data.forEach(row => {
    row.checked1 = newValue
  })
  // 批量更新后手动更新一次状态（避免循环中频繁触发，直接最后同步状态）
  updateChecked1State()
}

// 全选/取消全选第二列
const changeAll2Event = () => {
  const { data = [] } = ganttOptions
  const newValue = isAllChecked2.value
  data.forEach(row => {
    row.checked2 = newValue
  })
  updateChecked2State()
}

updateChecked1State()
updateChecked2State()
</script>
