<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #numFloatingFilter="{ option, column }">
        <el-input-number v-model="option.data" @change="changeFilterOption(option, column)"></el-input-number>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeGridInstance, VxeGridProps, VxeColumnPropTypes, VxeTableDefines } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  num: number
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const nameFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'ElInput'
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
      filterRender: {},
      filterMethod ({ option, row, column }) {
        if (option.data !== '' && option.data !== null) {
          return row[column.field] === Number(option.data)
        }
        return true
      },
      slots: {
        floatingFilter: 'numFloatingFilter'
      }
    }
  ],
  data: [
    { id: 10001, name: '无线蓝牙耳机', num: 20 },
    { id: 10002, name: '机械键盘', num: 50 },
    { id: 10003, name: '4K 显示器', num: 100 }
  ]
})

const changeFilterOption = (option: VxeColumnPropTypes.FilterItem, column: VxeTableDefines.ColumnInfo) => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.updateFilterOptionStatus(option, option.data !== '' && option.data !== null)
    $grid.saveFilterByEvent(new Event('change'), column)
  }
}
</script>
