<template>
  <div>
    <vxe-table
      ref="tableRef"
      border
      height="400"
      :floating-filter-config="{ enabled: true }"
      :data="tableData"
    >
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140" :filters="nameFilterOptions" :filter-render="nameFilterRender"></vxe-column>
      <vxe-column title="商品编码" field="nickname" width="200" :filters="nicknameFilterOptions" :filter-render="{}">
        <template #floatingFilter="{ option, column }">
          <el-input v-model="option.data" @input="changeFilterOption(option, column)"></el-input>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeTableInstance, VxeColumnPropTypes, VxeTableDefines } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const nameFilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])
const nameFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'ElInput'
})

const nicknameFilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])

const tableData = ref<RowVO[]>([
  { id: 10001, name: '无线蓝牙耳机', nickname: 'SKU-10001' },
  { id: 10002, name: '机械键盘', nickname: '' },
  { id: 10003, name: '4K 显示器', nickname: 'SKU-10003' }
])

const changeFilterOption = (option: VxeColumnPropTypes.FilterItem, column: VxeTableDefines.ColumnInfo) => {
  const $table = tableRef.value
  if ($table) {
    $table.updateFilterOptionStatus(option, !!option.data)
    $table.saveFilterByEvent(new Event('change'), column)
  }
}
</script>
