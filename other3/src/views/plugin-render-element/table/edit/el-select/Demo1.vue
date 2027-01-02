<template>
  <div>
    <vxe-button @click="insertEvent">新增</vxe-button>
    <vxe-button @click="saveEvent">保存</vxe-button>

    <vxe-table
      border
      show-overflow
      keep-source
      ref="tableRef"
      :edit-config="{ trigger: 'click', mode: 'row'}"
      :data="tableData">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" title="序号" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140" :edit-render="nameEditRender"></vxe-column>
      <vxe-column title="销售渠道" field="sex" width="200" :edit-render="sexEditRender"></vxe-column>
      <vxe-column title="销售渠道（多选）" field="sexList" width="200" :edit-render="sexListEditRender"></vxe-column>
      <vxe-column title="商品分类" field="role" width="200" :edit-render="roleEditRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { MessageBox } from 'element-ui'
import type { VxeTableInstance, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  sexList: string[]
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '1', sexList: [] },
      { id: 10002, name: '机械键盘', role: '家电', sex: '', sexList: ['0', '1'] },
      { id: 10003, name: '4K 显示器', role: '', sex: '', sexList: ['0'] }
    ]

    const nameEditRender: VxeColumnPropTypes.EditRender = {
      name: 'ElInput'
    }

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
      ]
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

    return {
      tableData,
      nameEditRender,
      sexEditRender,
      sexListEditRender,
      roleEditRender
    }
  },
  methods: {
    async insertEvent  () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const record = {
          name: '',
          role: '',
          sex: '',
          sexList: []
        }
        const { row: newRow } = await $table.insert(record)
        $table.setEditRow(newRow)
      }
    },
    saveEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const { insertRecords, removeRecords, updateRecords } = $table.getRecordset()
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
