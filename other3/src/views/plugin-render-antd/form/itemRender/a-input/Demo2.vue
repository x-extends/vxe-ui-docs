<template>
  <div>
    <vxe-form v-bind="formOptions" >
      <template #name="{ data }">
        <a-input v-model="data.name"></a-input>
      </template>

      <template #nickname="{ data }">
        <a-input v-model="data.nickname"></a-input>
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
  nickname: string
}

export default Vue.extend({
  data () {
    const formOptions: VxeFormProps<FormDataVO> = {
      titleWidth: 120,
      data: {
        name: '无线蓝牙耳机',
        nickname: ''
      },
      rules: {
        nickname: [
          { required: true, content: '请输入' }
        ]
      },
      items: [
        { field: 'name', title: '商品名称', span: 24, itemRender: {}, slots: { default: 'name' } },
        { field: 'nickname', title: '商品编码', span: 24, itemRender: {}, slots: { default: 'nickname' } },
        { align: 'center', span: 24, slots: { default: 'action' } }
      ]
    }

    return {
      formOptions
    }
  }
})
</script>
