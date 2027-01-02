<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #roleFilter="{ column }">
        <div v-for="(option, index) in column.filters" :key="index">
          <a-select v-model="option.data" :options="roleOptions" @change="changeFilterOption(option)"></a-select>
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
  role: string
}

export default Vue.extend({
  data () {
    const roleOptions = [
      { label: '数码', value: '数码' },
      { label: '家电', value: '家电' },
      { label: '家居', value: '家居' },
      { label: '食品', value: '食品' }
    ]

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', width: 80 },
        {
          field: 'name',
          title: '商品名称',
          minWidth: 140
        },
        {
          field: 'role',
          title: '商品分类',
          width: 200,
          filters: [
            { data: '' }
          ],
          filterRender: {},
          filterMethod ({ option, row, column }) {
            if (option.data) {
              return `${row[column.field]}` === option.data
            }
            return true
          },
          slots: {
            filter: 'roleFilter'
          }
        }
      ],
      data: [
        { id: 10001, name: '无线蓝牙耳机', role: '数码' },
        { id: 10002, name: '机械键盘', role: '数码' },
        { id: 10003, name: '空气净化器', role: '家电' },
        { id: 10004, name: '智能台灯', role: '家居' },
        { id: 10005, name: '坚果礼盒', role: '食品' }
      ]
    }

    return {
      gridOptions,
      roleOptions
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
