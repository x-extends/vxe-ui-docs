<template>
  <div>
    <vxe-button @click="insertEvent">新增</vxe-button>
    <vxe-button @click="saveEvent">保存</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { MessageBox } from 'element-ui'
import { VxeGridInstance, VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
}

export default Vue.extend({
  data () {
    const restaurants = [
      { value: '家居', name: '家居' },
      { value: '数码', name: '数码' },
      { value: '服饰', name: '服饰' },
      { value: '食品', name: '食品' }
    ]

    const roleEditRender: VxeColumnPropTypes.EditRender = {
      name: 'ElAutocomplete',
      props: {
        fetchSuggestions: (queryString: any, cb: (params: any) => void) => {
          const results = queryString ? restaurants.filter(item => (item.name.toLowerCase().indexOf(queryString.toLowerCase()) === 0)) : restaurants
          // 模拟后端接口
          setTimeout(() => {
            cb(results)
          }, 500 * Math.random())
        }
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      editRules: {
        role: [
          { required: true, content: '请输入' }
        ]
      },
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', title: '序号', width: 80 },
        { field: 'name', title: '商品名称', minWidth: 140, editRender: { name: 'ElInput' } },
        { field: 'role', title: '商品分类', width: 200, editRender: roleEditRender }
      ],
      data: [
        { id: 10001, name: '无线蓝牙耳机', role: '' },
        { id: 10002, name: '机械键盘', role: '数码' }
      ]
    }

    return {
      gridOptions,
      restaurants,
      roleEditRender
    }
  },
  methods: {
    async insertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const record = {
          nickname: ''
        }
        const { row: newRow } = await $grid.insert(record)
        $grid.setEditRow(newRow)
      }
    },
    saveEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const { insertRecords, removeRecords, updateRecords } = $grid.getRecordset()
        if (insertRecords.length || removeRecords.length || updateRecords.length) {
          MessageBox.alert(`insertRecords=${insertRecords.length}; removeRecords=${removeRecords.length}; updateRecords=${updateRecords.length}`)
        } else {
          MessageBox.alert('数据未改动！')
        }
      }
    }
  }
})
</script>
