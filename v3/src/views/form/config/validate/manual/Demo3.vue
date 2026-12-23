<template>
  <div>
    <vxe-button status="primary" @click="submitEvent">校验</vxe-button>
    <vxe-button @click="resetEvent">重置</vxe-button>
    <vxe-button @click="validateFieldEvent">校验名称</vxe-button>
    <vxe-button @click="clearValidateEvent">清除校验</vxe-button>

    <vxe-form ref="formRef" v-bind="formOptions"></vxe-form>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeFormInstance, VxeFormProps } from 'vxe-pc-ui'

interface FormDataVO {
  name: string
  role: string
  remark: string
  address: string
}

export default Vue.extend({
  data () {
    const formOptions: VxeFormProps<FormDataVO> = {
      data: {
        name: '',
        role: '',
        remark: '',
        address: ''
      },
      rules: {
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
      },
      items: [
        { field: 'name', title: '名称', span: 12, itemRender: { name: 'VxeInput' } },
        { field: 'role', title: '角色', span: 12, itemRender: { name: 'VxeInput' } },
        {
          title: '分组',
          span: 24,
          vertical: true,
          children: [
            { field: 'remark', title: '备注', span: 12, itemRender: { name: 'VxeInput' } },
            { field: 'address', title: '地址', span: 12, itemRender: { name: 'VxeTextarea' } }
          ]
        }
      ]
    }

    return {
      formOptions
    }
  },
  methods: {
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
    async validateFieldEvent () {
      const $form = this.$refs.formRef as VxeFormInstance<FormDataVO>
      if ($form) {
        const errMap = await $form.validateField('name')
        if (errMap) {
          VxeUI.modal.message({ content: '校验不通过！', status: 'error' })
        } else {
          VxeUI.modal.message({ content: '校验成功！', status: 'success' })
        }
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
