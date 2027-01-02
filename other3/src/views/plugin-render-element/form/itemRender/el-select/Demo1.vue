<template>
  <div>
    <vxe-form v-bind="formOptions" >
      <template #action>
        <el-button native-type="reset">重置</el-button>
        <el-button native-type="submit" type="primary">提交</el-button>
      </template>
    </vxe-form>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeFormProps, VxeFormItemPropTypes } from 'vxe-pc-ui'

interface FormDataVO {
  name: string
  nickname: string
  sex: string
  sexList: string[]
  type: string
  typeList: string[]
}

export default Vue.extend({
  data () {
    const sexItemRender: VxeFormItemPropTypes.ItemRender = {
      name: 'ElSelect',
      options: [
        { label: '线下', value: '线下' },
        { label: '线上', value: '线上' }
      ]
    }

    const sexListItemRender: VxeFormItemPropTypes.ItemRender = {
      name: 'ElSelect',
      props: {
        multiple: true
      },
      options: [
        { label: '线下', value: '线下' },
        { label: '线上', value: '线上' }
      ]
    }

    const typeItemRender: VxeFormItemPropTypes.ItemRender = {
      name: 'ElSelect',
      optionGroups: [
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
    }

    const typeListItemRender: VxeFormItemPropTypes.ItemRender = {
      name: 'ElSelect',
      props: {
        multiple: true
      },
      optionGroups: [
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
    }

    const formOptions: VxeFormProps<FormDataVO> = {
      titleWidth: 120,
      data: {
        name: '无线蓝牙耳机',
        nickname: 'SKU-10001',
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
        { field: 'name', title: '商品名称', span: 24, itemRender: { name: 'ElInput' } },
        { field: 'sex', title: '销售渠道', span: 24, itemRender: sexItemRender },
        { field: 'sexList', title: '销售渠道（多选）', span: 24, itemRender: sexListItemRender },
        { field: 'type', title: '商品品类', span: 24, itemRender: typeItemRender },
        { field: 'typeList', title: '商品品类（多选）', span: 24, itemRender: typeListItemRender },
        { align: 'center', span: 24, slots: { default: 'action' } }
      ]
    }

    return {
      formOptions,
      sexItemRender,
      sexListItemRender,
      typeItemRender,
      typeListItemRender
    }
  }
})
</script>
