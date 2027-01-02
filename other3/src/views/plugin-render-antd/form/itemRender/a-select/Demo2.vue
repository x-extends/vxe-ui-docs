<template>
  <div>
    <vxe-form v-bind="formOptions" >
      <template #name="{ data }">
        <a-input v-model="data.name"></a-input>
      </template>

      <template #sex="{ data }">
        <a-select v-model="data.sex">
          <a-select-option v-for="(item, index) in sexOptions" :key="index" :label="item.label" :value="item.value">
            <span>{{ item.label }}</span>
          </a-select-option>
        </a-select>
      </template>

      <template #sexList="{ data }">
        <a-select v-model="data.sexList" mode="multiple">
          <a-select-option v-for="(item, index) in sexOptions" :key="index" :label="item.label" :value="item.value">
            <span>{{ item.label }}</span>
          </a-select-option>
        </a-select>
      </template>

      <template #type="{ data }">
        <a-select v-model="data.type">
          <a-select-opt-group v-for="(item, i) in typeOptions" :key="i" :label="item.label">
            <a-select-option v-for="(child, j) in item.options" :key="j" :label="child.label" :value="child.value">
              <span>{{ child.label }}</span>
            </a-select-option>
          </a-select-opt-group>
        </a-select>
      </template>

      <template #typeList="{ data }">
        <a-select v-model="data.typeList" mode="multiple">
          <a-select-opt-group v-for="(item, i) in typeOptions" :key="i" :label="item.label">
            <a-select-option v-for="(child, j) in item.options" :key="j" :label="child.label" :value="child.value">
              <span>{{ child.label }}</span>
            </a-select-option>
          </a-select-opt-group>
        </a-select>
      </template>

      <template #action>
        <a-button html-type="reset">重置</a-button>
        <a-button html-type="submit" type="primary">提交</a-button>
      </template>
    </vxe-form>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeFormProps } from 'vxe-pc-ui'

interface FormDataVO {
  name: string
  sex: string
  sexList: string[]
  type: string
  typeList: string[]
}

export default Vue.extend({
  data () {
    const sexOptions = [
      { label: '线下', value: '线下' },
      { label: '线上', value: '线上' }
    ]

    const typeOptions = [
      {
        label: '数码产品',
        value: '1',
        options: [
          { label: '手机', value: '1-1' },
          { label: '笔记本', value: '1-2' }
        ]
      },
      {
        label: '家用电器',
        value: '2',
        options: [
          { label: '空调', value: '2-1' },
          { label: '冰箱', value: '2-2' }
        ]
      }
    ]

    const formOptions: VxeFormProps<FormDataVO> = {
      titleWidth: 130,
      data: {
        name: '无线蓝牙耳机',
        sex: '',
        sexList: [],
        type: '',
        typeList: []
      },
      rules: {
        sex: [
          { required: true, content: '请输入' }
        ],
        sexList: [
          { required: true, type: 'array', content: '请输入' }
        ],
        type: [
          { required: true, content: '请输入' }
        ],
        typeList: [
          { required: true, type: 'array', content: '请输入' }
        ]
      },
      items: [
        { field: 'name', title: '商品名称', span: 24, itemRender: {}, slots: { default: 'name' } },
        { field: 'sex', title: '销售渠道', span: 24, itemRender: {}, slots: { default: 'sex' } },
        { field: 'sexList', title: '销售渠道（多选）', span: 24, itemRender: {}, slots: { default: 'sexList' } },
        { field: 'type', title: '商品品类', span: 24, itemRender: {}, slots: { default: 'type' } },
        { field: 'typeList', title: '商品品类（多选）', span: 24, itemRender: {}, slots: { default: 'typeList' } },
        { align: 'center', span: 24, slots: { default: 'action' } }
      ]
    }

    return {
      formOptions,
      sexOptions,
      typeOptions
    }
  }
})
</script>
