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
  role: string
}

export default Vue.extend({
  data () {
    const roleFilterRender: VxeColumnPropTypes.FilterRender & { options: any[] } = {
      name: 'ASelect',
      options: [
        { label: '数码', value: '数码' },
        { label: '家电', value: '家电' },
        { label: '家居', value: '家居' },
        { label: '食品', value: '食品' }
      ]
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
          minWidth: 140
        },
        {
          field: 'role',
          title: '商品分类',
          width: 200,
          filters: [
            { data: '' }
          ],
          filterRender: roleFilterRender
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
      roleFilterRender
    }
  }
})
</script>
