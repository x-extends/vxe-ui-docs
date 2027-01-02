<template>
  <div>
    <vxe-table
      ref="tableRef"
      border
      show-overflow
      keep-source
      :data="tableData"
    >
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" title="序号" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140"></vxe-column>
      <vxe-column title="评分" field="num" width="200" :cell-render="{ name: 'ARate' }"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

interface RowVO {
  id: number
  name: string
  num: number
}

const tableData = ref<RowVO[]>([
  { id: 10001, name: '无线蓝牙耳机', num: 3 },
  { id: 10002, name: '机械键盘', num: 2 }
])
</script>
