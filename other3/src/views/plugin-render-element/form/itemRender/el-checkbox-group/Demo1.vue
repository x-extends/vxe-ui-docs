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
  hobbiesList: string[]
}

export default Vue.extend({
  data () {
    const hobbies1ItemRender: VxeFormItemPropTypes.ItemRender = {
      name: 'ElCheckboxGroup',
      options: [
        { label: '空调', value: '1' },
        { label: '平板', value: '2' },
        { label: '耳机', value: '3' },
        { label: '笔记本', value: '4' },
        { label: '手机', value: '5' }
      ]
    }

    const formOptions: VxeFormProps<FormDataVO> = {
      titleWidth: 120,
      data: {
        name: '无线蓝牙耳机',
        hobbiesList: []
      },
      items: [
        { field: 'name', title: '商品名称', span: 24, itemRender: { name: 'ElInput' } },
        { field: 'hobbiesList', title: '商品品类（多选）', span: 24, itemRender: hobbies1ItemRender },
        { align: 'center', span: 24, slots: { default: 'action' } }
      ]
    }

    return {
      formOptions,
      hobbies1ItemRender
    }
  }
})
</script>
