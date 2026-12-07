<template>
  <div>
    <vxe-form
      :data="formData"
      @submit="submitEvent"
      @reset="resetEvent"
    >
      <vxe-form-item title="名称" field="name" span="24" permission-code="UserManagePage" :item-render="{name: 'VxeInput'}"></vxe-form-item>
      <vxe-form-item title="昵称（无权限显示）" field="nickname" span="24" permission-code="UserDownloadPage" :item-render="{name: 'VxeInput'}"></vxe-form-item>
      <vxe-form-item title="性别" field="sex" span="12" :item-render="{name: 'VxeInput'}"></vxe-form-item>
      <vxe-form-item title="年龄" field="age" span="12" :item-render="{name: 'VxeInput'}"></vxe-form-item>
      <vxe-form-item title="地址" field="address" span="24" :item-render="{name: 'VxeTextarea'}"></vxe-form-item>
      <vxe-form-item align="center" span="24" :item-render="{}">
        <template #default>
          <vxe-button type="submit" status="primary" content="提交"></vxe-button>
          <vxe-button type="reset" content="重置"></vxe-button>
        </template>
      </vxe-form-item>
    </vxe-form>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'

interface FormDataVO {
  name: string
  nickname: string
  sex: string
  age: string
  address: string
}

export default Vue.extend({
  data () {
    const formData: FormDataVO = {
      name: 'test1',
      nickname: 'Testing',
      sex: '',
      age: '',
      address: ''
    }

    return {
      formData
    }
  },
  methods: {
    submitEvent () {
      VxeUI.modal.message({ content: '保存成功', status: 'success' })
    },
    resetEvent () {
      VxeUI.modal.message({ content: '重置事件', status: 'info' })
    }
  }
})
</script>
