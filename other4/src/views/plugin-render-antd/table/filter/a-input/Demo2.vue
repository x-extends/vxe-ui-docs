<template>
  <div>
    <vxe-table
      border
      height="400"
      ref="tableRef"
      :data="tableData">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140" :filters="nameFilterOptions" :filter-render="nameFilterRender"></vxe-column>
      <vxe-column title="商品编码" field="nickname" width="200" :filters="nicknameFilterOptions" :filter-render="{}" :filter-method="nicknameFilterMethod">
        <template #filter="{ column }">
          <div v-for="(option, index) in column.filters" :key="index">
            <a-input v-model:value="option.data" @change="changeFilterOption(option)"></a-input>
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
  nickname: string
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const tableData = ref<RowVO[]>([
  { id: 10001, name: '无线蓝牙耳机', nickname: 'SKU-10001' },
  { id: 10002, name: '机械键盘', nickname: '' },
  { id: 10003, name: '4K 显示器', nickname: 'SKU-10003' }
])

const nameFilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])
const nameFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'AInput'
})

const nicknameFilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])

const nicknameFilterMethod: VxeColumnPropTypes.FilterMethod = ({ option, row, column }) => {
  if (option.data) {
    return `${row[column.field]}`.indexOf(option.data) > -1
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
