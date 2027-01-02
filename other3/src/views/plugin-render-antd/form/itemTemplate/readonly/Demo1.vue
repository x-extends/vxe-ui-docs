<template>
  <div>
    <a-button type="primary" @click="toggleReadonly">切换只读</a-button>

    <vxe-form
      title-colon
      title-width="120"
      title-align="right"
      :readonly="isReadonly"
      :data="formData"
      :rules="formRules">
      <vxe-form-group span="24">
        <vxe-form-item title="商品名称" field="name" span="12" :item-render="{}">
          <template #default="{ readonly }">
            <span v-if="readonly">查看模式：{{ formData.name }}</span>
            <a-input v-else v-model="formData.name"></a-input>
          </template>
        </vxe-form-item>
        <vxe-form-item title="库存数量" field="num" span="8" :item-render="{}">
          <template #default="{ readonly }">
            <span v-if="readonly">查看模式：{{ formData.num }}</span>
            <a-input v-else v-model="formData.num"></a-input>
          </template>
        </vxe-form-item>
      </vxe-form-group>
      <vxe-form-item title="发货地址" field="address" span="24" :item-render="{}">
        <template #default="{ readonly }">
          <span v-if="readonly">查看模式：{{ formData.address }}</span>
          <a-textarea v-else v-model="formData.address"></a-textarea>
        </template>
      </vxe-form-item>
      <vxe-form-item align="center" span="24">
        <template #default="{ readonly }">
          <a-button v-if="!readonly" html-type="reset">重置</a-button>
          <a-button v-if="!readonly" html-type="submit" type="primary">提交</a-button>
        </template>
      </vxe-form-item>
    </vxe-form>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeFormPropTypes } from 'vxe-pc-ui'

interface FormDataVO {
  name: string
  nickname: string
  num: number
  float: number
  integer: number
  amount: number
  address: string
}

export default Vue.extend({
  data () {
    const formData: FormDataVO = {
      name: '无线蓝牙耳机',
      nickname: 'SKU-10001',
      num: 4236985.3,
      integer: 100000,
      float: 31200.33,
      amount: 100000,
      address: '广东广州深圳市'
    }
    const formRules: VxeFormPropTypes.Rules = {
      num: [
        { required: true, message: '必填' }
      ]
    }
    return {
      isReadonly: false,
      formData,
      formRules
    }
  },
  methods: {
    toggleReadonly () {
      this.isReadonly = !this.isReadonly
    }
  }
})
</script>
