<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  num: number
}

const nameFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'ElInput'
})

const numFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'ElInputNumber'
})

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  height: 400,
  floatingFilterConfig: {
    enabled: true
  },
  columns: [
    { type: 'checkbox', width: 60 },
    { type: 'seq', width: 80 },
    {
      field: 'name',
      title: '商品名称',
      minWidth: 140,
      filters: [
        { data: '' }
      ],
      filterRender: nameFilterRender
    },
    {
      field: 'num',
      title: '库存数量',
      minWidth: 200,
      filters: [
        { data: '' }
      ],
      filterRender: numFilterRender,
      filterMethod ({ option, row, column }) {
        if (option.data !== '' && option.data !== null) {
          return row[column.field] === Number(option.data)
        }
        return true
      }
    }
  ],
  data: [
    { id: 10001, name: '无线蓝牙耳机', num: 20 },
    { id: 10002, name: '机械键盘', num: 50 },
    { id: 10003, name: '4K 显示器', num: 100 }
  ]
})
</script>
