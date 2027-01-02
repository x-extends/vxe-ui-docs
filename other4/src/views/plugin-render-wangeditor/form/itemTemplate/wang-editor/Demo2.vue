<template>
  <div>
    <vxe-form
      title-width="120"
      :data="formData"
    >
      <vxe-form-item title="商品名称" field="name" span="24" :item-render="{}">
        <template #default>
          <vxe-input v-model="formData.name"></vxe-input>
        </template>
      </vxe-form-item>
      <vxe-form-item title="富文本" field="remark" span="24" :item-render="{}">
        <template #default="{ data }">
          <wang-editor v-model="data.remark"></wang-editor>
        </template>
      </vxe-form-item>
      <vxe-form-item align="center" span="24">
        <template #default>
          <vxe-button type="reset">重置</vxe-button>
          <vxe-button type="submit" status="primary">提交</vxe-button>
        </template>
      </vxe-form-item>
    </vxe-form>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

interface FormDataVO {
  name: string
  remark: string
}

const formData = ref<FormDataVO>({
  name: '无线蓝牙耳机',
  remark: ''
})
</script>
