<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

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

    const nicknameFilterRender: VxeColumnPropTypes.FilterRender = {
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
          filterRender: nicknameFilterRender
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
      nameFilterRender,
      nicknameFilterRender
    }
  }
})
</script>
