<template>
  <div>
    <vxe-form v-bind="formOptions" >
      <template #name="{ data }">
        <el-input v-model="data.name"></el-input>
      </template>

      <template #nickname="{ data }">
        <el-input v-model="data.nickname"></el-input>
      </template>

      <template #action>
        <el-button native-type="reset">重置</el-button>
        <el-button native-type="submit" type="primary">提交</el-button>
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
