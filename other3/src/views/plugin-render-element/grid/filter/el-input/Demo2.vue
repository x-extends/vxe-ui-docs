<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #nameFilter="{ column }">
        <div v-for="(option, index) in column.filters" :key="index">
          <el-input v-model="option.data" @input="changeFilterOption(option)"></el-input>
        </div>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridInstance, VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
}

export default Vue.extend({
  data () {
    const nameFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'ElInput'
    }

    const gridOptions: VxeGridProps<RowVO> = {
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
    }
    return {
      gridOptions,
      nameFilterRender
    }
  },
  methods: {
    changeFilterOption (option: VxeColumnPropTypes.FilterItem) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.updateFilterOptionStatus(option, !!option.data)
      }
    }
  }
})
</script>
