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
      <vxe-column title="上架日期" field="date1" width="200" :filters="date1FilterOptions" :filter-render="date1FilterRender"></vxe-column>
      <vxe-column title="创建时间" field="date2" width="200" :filters="date2FilterOptions" :filter-render="date2FilterRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  date1: string
  date2: string
}

const nameFilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])
const nameFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'ElInput'
})

const date1FilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])
const date1FilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'ElDatePicker',
  props: {
    valueFormat: 'YYYY-MM-DD'
  }
})

const date2FilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])
const date2FilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'ElDatePicker',
  props: {
    type: 'datetime',
    valueFormat: 'YYYY-MM-DD HH:mm:ss'
  }
})

const tableData = ref<RowVO[]>([
  { id: 10001, name: '无线蓝牙耳机', date1: '', date2: '' },
  { id: 10002, name: '机械键盘', date1: '2018-01-01', date2: '2018-01-02 10:10:30' },
  { id: 10003, name: '机械键盘', date1: '2018-01-04', date2: '2018-01-10 10:10:30' }
])
</script>
