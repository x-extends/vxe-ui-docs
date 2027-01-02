<template>
  <div>
    <vxe-form v-bind="formOptions" >
      <template #name="{ data }">
        <el-input v-model="data.name"></el-input>
      </template>

      <template #hobbies1="{ data }">
        <el-radio-group v-model="data.hobbies1">
          <el-radio v-for="item in hobbies1Options" :key="item.value" :value="item.value">{{ item.label }}</el-radio>
        </el-radio-group>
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
  hobbies1: string
}

const hobbies1Options = [
  { label: '空调', value: '1' },
  { label: '平板', value: '2' },
  { label: '耳机', value: '3' },
  { label: '笔记本', value: '4' },
  { label: '手机', value: '5' }
]

export default Vue.extend({
  data () {
    const formOptions: VxeFormProps<FormDataVO> = {
      titleWidth: 120,
      data: {
        name: '无线蓝牙耳机',
        hobbies1: ''
      },
      items: [
        { field: 'name', title: '商品名称', span: 24, itemRender: {}, slots: { default: 'name' } },
        { field: 'hobbies1', title: '商品品类', span: 24, itemRender: {}, slots: { default: 'hobbies1' } },
        { align: 'center', span: 24, slots: { default: 'action' } }
      ]
    }

    return {
      formOptions,
      hobbies1Options
    }
  }
})
</script>
