<template>
  <div>
    <vxe-form v-bind="formOptions" >
      <template #name="{ data }">
        <el-input v-model="data.name"></el-input>
      </template>

      <template #hobbiesList="{ data }">
        <el-checkbox-group v-model="data.hobbiesList">
          <el-checkbox v-for="item in hobbies1Options" :key="item.value" :value="item.value" :label="item.label"></el-checkbox>
        </el-checkbox-group>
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
  hobbiesList: string[]
}

export default Vue.extend({
  data () {
    const hobbies1Options = [
      { label: '空调', value: '1' },
      { label: '平板', value: '2' },
      { label: '耳机', value: '3' },
      { label: '笔记本', value: '4' },
      { label: '手机', value: '5' }
    ]

    const formOptions: VxeFormProps<FormDataVO> = {
      titleWidth: 120,
      data: {
        name: '无线蓝牙耳机',
        hobbiesList: []
      },
      items: [
        { field: 'name', title: '商品名称', span: 24, itemRender: {}, slots: { default: 'name' } },
        { field: 'hobbiesList', title: '商品品类（多选）', span: 24, itemRender: {}, slots: { default: 'hobbiesList' } },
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
