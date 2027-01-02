<template>
  <div>
    <vxe-table
      border
      height="400"
      :floating-filter-config="{ enabled: true }"
      :data="tableData"
    >
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140" :filters="nameFilterOptions" :filter-render="nameFilterRender"></vxe-column>
      <vxe-column title="库存数量" field="num" width="200" :filters="numFilterOptions" :filter-render="numFilterRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  num: number
}

const nameFilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])
const nameFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'ElInput'
})

const numFilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])
const numFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'ElInputNumber'
})

const tableData = ref<RowVO[]>([
  { id: 10001, name: '无线蓝牙耳机', num: 20 },
  { id: 10002, name: '机械键盘', num: 50 },
  { id: 10003, name: '4K 显示器', num: 100 }
])
</script>
