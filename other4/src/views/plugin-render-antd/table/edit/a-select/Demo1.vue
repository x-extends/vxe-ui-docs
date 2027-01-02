<template>
  <div>
    <vxe-button @click="insertEvent">新增</vxe-button>
    <vxe-button @click="saveEvent">保存</vxe-button>

    <vxe-table
      ref="tableRef"
      border
      show-overflow
      keep-source
      :edit-config="{ trigger: 'click', mode: 'row'}"
      :data="tableData"
    >
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" title="序号" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140" :edit-render="nameEditRender"></vxe-column>
      <vxe-column title="销售渠道" field="sex" width="200" :edit-render="sexEditRender"></vxe-column>
      <vxe-column title="销售渠道（多选）" field="sexList" width="200" :edit-render="sexListEditRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { Modal } from 'ant-design-vue'
import type { VxeTableInstance, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  sex: string
  sexList: string[]
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const nameEditRender = reactive<VxeColumnPropTypes.EditRender>({
  name: 'AInput'
})

const sexEditRender = reactive<VxeColumnPropTypes.EditRender>({
  name: 'ASelect',
  options: [
    { label: '线上', value: '1' },
    { label: '线下', value: '0' }
  ]
})

const sexListEditRender = reactive<VxeColumnPropTypes.EditRender>({
  name: 'ASelect',
  props: {
    mode: 'multiple'
  },
  options: [
    { label: '线上', value: '1' },
    { label: '线下', value: '0' }
  ]
})

const tableData = ref<RowVO[]>([
  { id: 10001, name: '无线蓝牙耳机', sex: '1', sexList: [] },
  { id: 10002, name: '机械键盘', sex: '', sexList: ['0', '1'] }
])

const insertEvent = async () => {
  const $table = tableRef.value
  if ($table) {
    const record = {
      name: ''
    }
    const { row: newRow } = await $table.insert(record)
    $table.setEditRow(newRow)
  }
}

const saveEvent = () => {
  const $table = tableRef.value
  if ($table) {
    const { insertRecords, removeRecords, updateRecords } = $table.getRecordset()
    if (insertRecords.length || removeRecords.length || updateRecords.length) {
      Modal.success({
        title: '提示',
        content: `insertRecords=${insertRecords.length}; removeRecords=${removeRecords.length}; updateRecords=${updateRecords.length}`
      })
    } else {
      Modal.info({
        title: '提示',
        content: '数据未改动！'
      })
    }
  }
}
</script>
