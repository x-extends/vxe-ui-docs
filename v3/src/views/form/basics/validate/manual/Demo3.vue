<template>
  <div>
    <vxe-button status="primary" @click="submitEvent">校验</vxe-button>
    <vxe-button @click="resetEvent">重置</vxe-button>
    <vxe-button @click="clearValidateEvent">清除校验</vxe-button>

    <vxe-form
      ref="formRef"
      :data="formData"
      :rules="formRules"
    >
      <vxe-form-item title="名称" field="name" span="12" :item-render="{}">
        <template #default="params">
          <vxe-input v-model="formData.name" @change="changeEvent(params)"></vxe-input>
        </template>
      </vxe-form-item>
      <vxe-form-item title="角色" field="role" span="12" :item-render="{}">
        <template #default="params">
          <vxe-input v-model="formData.role" @change="changeEvent(params)"></vxe-input>
        </template>
      </vxe-form-item>
      <vxe-form-group title="分组" span="24" vertical>
        <vxe-form-item title="备注" field="remark" span="12" :item-render="{}">
          <template #default="params">
            <vxe-input v-model="formData.remark" @change="changeEvent(params)"></vxe-input>
          </template>
        </vxe-form-item>
        <vxe-form-item title="地址" field="address" span="12" :item-render="{}">
          <template #default="params">
            <vxe-textarea v-model="formData.address" @change="changeEvent(params)"></vxe-textarea>
          </template>
        </vxe-form-item>
      </vxe-form-group>
    </vxe-form>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeFormInstance, VxeFormPropTypes } from 'vxe-pc-ui'

interface FormDataVO {
  name: string
  role: string
  remark: string
  address: string
}

export default Vue.extend({
  data () {
    const formData: FormDataVO = {
      name: '',
      role: '',
      remark: '',
      address: ''
    }

    const formRules: VxeFormPropTypes.Rules<FormDataVO> = {
      name: [
        { required: true, content: '必须填写' }
      ],
      role: [
        { required: true, content: '必须填写' }
      ],
      remark: [
        { required: true, content: '必须填写' }
      ],
      address: [
        { required: true, content: '必须填写' }
      ]
    }

    return {
      formData,
      formRules
    }
  },
  methods: {
    changeEvent (params: any) {
      const $form = this.$refs.formRef as VxeFormInstance<FormDataVO>
      if ($form) {
        $form.updateStatus(params)
      }
    },
    async submitEvent () {
      const $form = this.$refs.formRef as VxeFormInstance<FormDataVO>
      if ($form) {
        const errMaps = await $form.validate()
        if (!errMaps) {
          VxeUI.modal.message({ content: '验证成功', status: 'success' })
        }
      }
    },
    resetEvent () {
      const $form = this.$refs.formRef as VxeFormInstance<FormDataVO>
      if ($form) {
        $form.reset()
        VxeUI.modal.message({ content: '重置事件', status: 'info' })
      }
    },
    clearValidateEvent () {
      const $form = this.$refs.formRef as VxeFormInstance<FormDataVO>
      if ($form) {
        $form.clearValidate()
      }
    }
  }
})
</script>
