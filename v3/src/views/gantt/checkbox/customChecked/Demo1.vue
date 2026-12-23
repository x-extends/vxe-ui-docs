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
  name: string
  role: string
  sex: string
  age: number
  address: string
  checked1: boolean
  checked2: boolean
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskConfig: {
        titleField: 'name'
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
        { field: 'name', title: '姓名' },
        { field: 'checked2', title: '', width: 60, slots: { header: 'checked2_header', default: 'checked2_default' } },
        { field: 'role', title: '岗位' },
        { field: 'sex', title: '性别' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', checked1: false, checked2: false },
        { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', checked1: false, checked2: false },
        { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', checked1: false, checked2: false },
        { id: 10004, name: '赵六4', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '设计师', sex: '女', age: 23, address: '上海市浦东新区', checked1: false, checked2: false },
        { id: 10005, name: '张三5', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区', checked1: false, checked2: false },
        { id: 10006, name: '李四6', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '设计师', sex: '女', age: 23, address: '上海市浦东新区', checked1: false, checked2: false },
        { id: 10007, name: '王五7', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '产品经理', sex: '女', age: 38, address: '上海市浦东新区', checked1: false, checked2: false },
        { id: 10008, name: '赵六8', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '设计师', sex: '男', age: 24, address: '上海市浦东新区', checked1: false, checked2: false },
        { id: 10009, name: '张三9', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '测试工程师', sex: '男', age: 35, address: '上海市浦东新区', checked1: false, checked2: false },
        { id: 10010, name: '李四10', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师', sex: '女', age: 31, address: '上海市浦东新区', checked1: false, checked2: false },
        { id: 10011, name: '王五11', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '产品经理', sex: '女', age: 45, address: '上海市浦东新区', checked1: false, checked2: false },
        { id: 10012, name: '赵六12', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '测试工程师', sex: '男', age: 39, address: '广州市天河区', checked1: false, checked2: false },
        { id: 10013, name: '张三13', start: '2024-03-01', end: '2024-03-05', progress: 50, role: '开发工程师', sex: '女', age: 38, address: '上海市浦东新区', checked1: false, checked2: false }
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
