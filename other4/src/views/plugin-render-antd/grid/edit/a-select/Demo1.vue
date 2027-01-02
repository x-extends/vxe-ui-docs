<template>
  <div>
    <vxe-button @click="insertEvent">新增</vxe-button>
    <vxe-button @click="saveEvent">保存</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import { Modal } from 'ant-design-vue'
import { VxeGridInstance, VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  sex: string
  sexList: string[]
}

const gridRef = ref<VxeGridInstance<RowVO>>()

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

const gridOptions = reactive<VxeGridProps<RowVO>>({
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
    { field: 'name', title: '商品名称', minWidth: 140, editRender: { name: 'AInput' } },
    { field: 'sex', title: '销售渠道', width: 200, editRender: sexEditRender },
    { field: 'sexList', title: '销售渠道（多选）', width: 200, editRender: sexListEditRender }
  ],
  data: [
    { id: 10001, name: '无线蓝牙耳机', sex: '1', sexList: [] },
    { id: 10002, name: '机械键盘', sex: '', sexList: ['0', '1'] }
  ]
})

const insertEvent = async () => {
  const $grid = gridRef.value
  if ($grid) {
    const record = {
      nickname: ''
    }
    const { row: newRow } = await $grid.insert(record)
    $grid.setEditRow(newRow)
  }
}

const saveEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    const { insertRecords, removeRecords, updateRecords } = $grid.getRecordset()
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
