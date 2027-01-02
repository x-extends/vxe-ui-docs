<template>
  <div>
    <vxe-table
      border
      height="400"
      ref="tableRef"
      :data="tableData">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140"></vxe-column>
      <vxe-column title="商品分类" field="role" width="200" :filters="roleFilterOptions" :filter-render="{}" :filter-method="roleFilterMethod">
        <template #filter="{ column }">
          <div v-for="(option, index) in column.filters" :key="index">
            <a-select v-model:value="option.data" :options="roleOptions" @change="changeFilterOption(option)"></a-select>
          </div>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeTableInstance, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const tableData = ref<RowVO[]>([
  { id: 10001, name: '无线蓝牙耳机', role: '数码' },
  { id: 10002, name: '机械键盘', role: '数码' },
  { id: 10003, name: '空气净化器', role: '家电' },
  { id: 10004, name: '智能台灯', role: '家居' },
  { id: 10005, name: '坚果礼盒', role: '食品' }
])

const roleOptions = [
  { label: '数码', value: '数码' },
  { label: '家电', value: '家电' },
  { label: '家居', value: '家居' },
  { label: '食品', value: '食品' }
]

const roleFilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])

const roleFilterMethod: VxeColumnPropTypes.FilterMethod = ({ option, row, column }) => {
  if (option.data) {
    return row[column.field] === option.data
  }
  return true
}

const changeFilterOption = (option: VxeColumnPropTypes.FilterItem) => {
  const $table = tableRef.value
  if ($table) {
    $table.updateFilterOptionStatus(option, !!option.data)
  }
}
</script>
