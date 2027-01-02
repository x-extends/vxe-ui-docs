<template>
  <div>
    <vxe-button @click="exportEvent">直接导出 XLSX 文件</vxe-button>
    <vxe-button @click="importEvent">直接导入 XLSX 文件</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 500,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '商品名称' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '线上', age: 28, address: '浙江杭州' },
        { id: 10002, name: '机械键盘', role: '服饰', sex: '线下', age: 22, address: '广东广州' },
        { id: 10003, name: '4K 显示器', role: '食品', sex: '线上', age: 32, address: '上海' },
        { id: 10004, name: '智能手表', role: '家居', sex: '线下', age: 24, address: '上海' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    exportEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.exportData({
          type: 'xlsx',
          original: true
        })
      }
    },
    importEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.importData({
          types: ['xlsx']
        })
      }
    }
  }
})
</script>
