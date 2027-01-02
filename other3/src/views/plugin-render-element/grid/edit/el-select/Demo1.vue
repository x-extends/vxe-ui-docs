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
  sex: string
  sexList: string[]
}

export default Vue.extend({
  data () {
    const sexEditRender: VxeColumnPropTypes.EditRender = {
      name: 'ElSelect',
      options: [
        { label: '线上', value: '1' },
        { label: '线下', value: '0' }
      ]
    }

    const sexListEditRender: VxeColumnPropTypes.EditRender = {
      name: 'ElSelect',
      props: {
        multiple: true
      },
      options: [
        { label: '线上', value: '1' },
        { label: '线下', value: '0' }
      ],
      events: {
        change (cellParams, eventParams) {
          const { row, column } = cellParams
          console.log('change', row, column.field, eventParams)
        }
      }
    }

    const allList = [
      { label: '数码', value: '数码' },
      { label: '家电', value: '家电' },
      { label: '服饰', value: '服饰' },
      { label: '食品', value: '食品' }
    ]

    const roleEditRender: VxeColumnPropTypes.EditRender & { props: any } = {
      name: 'ElSelect',
      options: [],
      props: {
        remote: true,
        loading: false,
        filterable: true,
        remoteShowSuffix: true,
        remoteMethod (query: string) {
          if (query) {
            roleEditRender.props.loading = true
            setTimeout(() => {
              roleEditRender.props.loading = false
              roleEditRender.options = allList.filter((item) => {
                return item.label.toLowerCase().includes(query.toLowerCase())
              })
            }, 200)
          } else {
            roleEditRender.options = []
          }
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
        sex: [
          { required: true, content: '请输入' }
        ],
        sexList: [
          { required: true, type: 'array', content: '请输入' }
        ]
      },
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', title: '序号', width: 80 },
        { field: 'name', title: '商品名称', minWidth: 140, editRender: { name: 'ElInput' } },
        { field: 'sex', title: '销售渠道', width: 140, editRender: sexEditRender },
        { field: 'sexList', title: '销售渠道（多选）', width: 200, editRender: sexListEditRender },
        { field: 'role', title: '商品分类', width: 140, editRender: roleEditRender }
      ],
      data: [
        { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '1', sexList: [] },
        { id: 10002, name: '机械键盘', role: '家电', sex: '', sexList: ['0', '1'] },
        { id: 10003, name: '4K 显示器', role: '', sex: '', sexList: ['0'] }
      ]
    }

    return {
      gridOptions,
      sexEditRender,
      sexListEditRender,
      roleEditRender,
      allList
    }
  },
  methods: {
    async insertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const record = {
          name: '',
          role: '',
          sex: '',
          sexList: []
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
