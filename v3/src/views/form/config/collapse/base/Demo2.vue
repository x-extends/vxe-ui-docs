<template>
  <div>
    <vxe-form ref="formRef" v-bind="formOptions"></vxe-form>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeFormInstance, VxeFormProps } from 'vxe-pc-ui'

interface FormDataVO {
  name: string
  role: string
  nickname: string
  sex: string
  age: string
  num: string
  createDate: string
  updateDate: string
}

export default Vue.extend({
  data () {
    const formOptions: VxeFormProps<FormDataVO> = {
      titleWidth: 100,
      titleColon: true,
      titleAlign: 'right',
      collapseStatus: false,
      data: {
        name: 'test1',
        role: '',
        nickname: 'Testing',
        sex: '',
        age: '',
        num: '',
        createDate: '',
        updateDate: ''
      },
      items: [
        { field: 'name', title: '名称', span: 12, itemRender: { name: 'VxeInput' } },
        { field: 'nickname', title: '昵称', span: 12, itemRender: { name: 'VxeInput' } },
        { field: 'role', title: '角色', span: 12, folding: true, itemRender: { name: 'VxeInput' } },
        { field: 'sex', title: '性别', span: 12, folding: true, itemRender: { name: 'VxeInput' } },
        { field: 'age', title: '年龄', span: 12, folding: true, itemRender: { name: 'VxeInput' } },
        { field: 'num', title: '大小', span: 12, folding: true, itemRender: { name: 'VxeInput' } },
        { field: 'createDate', title: '创建时间', span: 12, folding: true, itemRender: { name: 'VxeInput' } },
        { field: 'updateDate', title: '更新时间', span: 12, folding: true, itemRender: { name: 'VxeInput' } },
        {
          align: 'center',
          span: 24,
          itemRender: {
            name: 'VxeButton',
            props: { content: '展开与收起', status: 'primary' },
            events: {
              click (params) {
                params.$form.toggleCollapse()
              }
            }
          }
        }
      ]
    }

    return {
      formOptions
    }
  }
})
</script>
