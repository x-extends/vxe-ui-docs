<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  flag: boolean
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', title: '序号', width: 80 },
        { field: 'name', title: '商品名称', minWidth: 140 },
        { field: 'flag', title: '上架状态', width: 200, cellRender: { name: 'ASwitch' } }
      ],
      data: [
        { id: 10001, name: '无线蓝牙耳机', flag: true },
        { id: 10002, name: '机械键盘', flag: false }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
