<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #nameFilter="{ column }">
        <div v-for="(option, index) in column.filters" :key="index">
          <a-input v-model:value="option.data" @change="changeFilterOption(option)"></a-input>
        </div>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGridInstance, VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const nameFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'AInput'
})

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  height: 400,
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
      field: 'nickname',
      title: '商品编码',
      minWidth: 200,
      filters: [
        { data: '' }
      ],
      filterRender: {},
      filterMethod ({ option, row, column }) {
        if (option.data) {
          return `${row[column.field]}`.indexOf(option.data) > -1
        }
        return true
      },
      slots: {
        filter: 'nameFilter'
      }
    }
  ],
  data: [
    { id: 10001, name: '无线蓝牙耳机', nickname: 'SKU-10001' },
    { id: 10002, name: '机械键盘', nickname: '' },
    { id: 10003, name: '4K 显示器', nickname: 'SKU-10003' }
  ]
})

const changeFilterOption = (option: VxeColumnPropTypes.FilterItem) => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.updateFilterOptionStatus(option, !!option.data)
  }
}
</script>
