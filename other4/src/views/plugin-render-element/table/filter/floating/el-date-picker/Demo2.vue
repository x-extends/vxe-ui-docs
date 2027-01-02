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
      <vxe-column title="上架日期" field="date1" width="200" :filters="date1FilterOptions" :filter-render="{}">
        <template #floatingFilter="{ option, column }">
          <el-date-picker v-model="option.data" value-format="YYYY-MM-DD" @change="changeFilterOption(option, column)"></el-date-picker>
        </template>
      </vxe-column>
      <vxe-column title="创建时间" field="date2" width="200" :filters="date2FilterOptions" :filter-render="{}">
        <template #floatingFilter="{ option, column }">
          <el-date-picker v-model="option.data" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" @change="changeFilterOption(option, column)"></el-date-picker>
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
  date1: string
  date2: string
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const nameFilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])
const nameFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'ElInput'
})

const date1FilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])

const date2FilterOptions = reactive<VxeColumnPropTypes.Filters>([
  { data: '' }
])

const tableData = ref<RowVO[]>([
  { id: 10001, name: '无线蓝牙耳机', date1: '', date2: '' },
  { id: 10002, name: '机械键盘', date1: '2018-01-01', date2: '2018-01-02 10:10:30' },
  { id: 10003, name: '机械键盘', date1: '2018-01-04', date2: '2018-01-10 10:10:30' }
])

const changeFilterOption = (option: VxeColumnPropTypes.FilterItem, column: VxeTableDefines.ColumnInfo) => {
  const $table = tableRef.value
  if ($table) {
    $table.updateFilterOptionStatus(option, !!option.data)
    $table.saveFilterByEvent(new Event('change'), column)
  }
}
</script>
