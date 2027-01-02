<template>
  <div>
    <vxe-form
      title-width="120"
      :data="formData">
      <vxe-form-item title="商品名称" field="name" span="24" :item-render="{ name: 'ElInput' }"></vxe-form-item>
      <vxe-form-item title="销售渠道" field="sex" span="24" :item-render="sexItemRender"></vxe-form-item>
      <vxe-form-item title="销售渠道（多选）" field="sexList" span="24" :item-render="sexListItemRender"></vxe-form-item>
      <vxe-form-item title="商品品类" field="type" span="24" :item-render="typeItemRender"></vxe-form-item>
      <vxe-form-item title="商品品类（多选）" field="typeList" span="24" :item-render="typeListItemRender"></vxe-form-item>
      <vxe-form-item align="center" span="24">
        <template #default>
          <el-button native-type="reset">重置</el-button>
          <el-button native-type="submit" type="primary">提交</el-button>
        </template>
      </vxe-form-item>
    </vxe-form>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeFormItemPropTypes } from 'vxe-pc-ui'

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
    const formData: FormDataVO = {
      name: '无线蓝牙耳机',
      nickname: 'SKU-10001',
      sex: '',
      sexList: [],
      type: '',
      typeList: []
    }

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

    return {
      formData,
      sexItemRender,
      sexListItemRender,
      typeItemRender,
      typeListItemRender
    }
  }
})
</script>
