<template>
  <div>
    <vxe-button @click="insertEvent">新增</vxe-button>
    <vxe-button @click="saveEvent">保存</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #edit_name="{ row }">
        <el-input v-model="row.name"></el-input>
      </template>

      <template #default_sex="{ row }">
        <span>{{ formatSexLabel([row.sex]) }}</span>
      </template>
      <template #edit_sex="{ row }">
        <el-select v-model="row.sex">
          <el-option v-for="item in sexOptions" :key="item.value" :value="item.value" :label="item.label"></el-option>
        </el-select>
      </template>

      <template #default_sexList="{ row }">
        <span>{{ formatSexLabel(row.sexList) }}</span>
      </template>
      <template #edit_sexList="{ row }">
        <el-select v-model="row.sexList" multiple @change="sexListChangeEvent">
          <el-option v-for="item in sexOptions" :key="item.value" :value="item.value" :label="item.label"></el-option>
        </el-select>
      </template>

      <template #default_role="{ row }">
        <span>{{ row.role }}</span>
      </template>
      <template #edit_role="{ row }">
        <el-select v-model="row.role" :loading="roleLoading" :remote-method="roleRemoteMethod" filterable remote>
          <el-option v-for="item in roleOptions" :key="item.value" :value="item.value" :label="item.label"></el-option>
        </el-select>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { MessageBox } from 'element-ui'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  sexList: string[]
}

export default Vue.extend({
  data () {
    const sexOptions = [
      { label: '线上', value: '1' },
      { label: '线下', value: '0' }
    ]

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
        { field: 'name', title: '商品名称', minWidth: 140, editRender: { autofocus: '.el-input__inner' }, slots: { edit: 'edit_name' } },
        { field: 'sex', title: '销售渠道', width: 140, editRender: {}, slots: { default: 'default_sex', edit: 'edit_sex' } },
        { field: 'sexList', title: '销售渠道（多选）', width: 200, editRender: {}, slots: { default: 'default_sexList', edit: 'edit_sexList' } },
        { field: 'role', title: '商品分类', width: 140, editRender: {}, slots: { default: 'default_role', edit: 'edit_role' } }
      ],
      data: [
        { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '1', sexList: [] },
        { id: 10002, name: '机械键盘', role: '家电', sex: '', sexList: ['0', '1'] },
        { id: 10003, name: '4K 显示器', role: '', sex: '', sexList: ['0'] }
      ]
    }

    const allList = [
      { label: '数码', value: '数码' },
      { label: '家电', value: '家电' },
      { label: '服饰', value: '服饰' },
      { label: '食品', value: '食品' }
    ]
    const roleOptions: any[] = []
    const roleLoading = false

    return {
      gridOptions,
      sexOptions,
      roleOptions,
      roleLoading,
      allList
    }
  },
  methods: {
    formatSexLabel (sexList: string[]) {
      if (sexList) {
        return sexList.map(sex => {
          const item = this.sexOptions.find(item => item.value === sex)
          return item ? item.label : sex
        }).join(',')
      }
      return ''
    },
    roleRemoteMethod (query: string) {
      if (query) {
        this.roleLoading = true
        setTimeout(() => {
          this.roleLoading = false
          this.roleOptions = this.allList.filter((item) => {
            return item.label.toLowerCase().includes(query.toLowerCase())
          })
        }, 200)
      } else {
        this.roleOptions = []
      }
    },
    sexListChangeEvent (eventParams) {
      console.log(eventParams)
    },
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
