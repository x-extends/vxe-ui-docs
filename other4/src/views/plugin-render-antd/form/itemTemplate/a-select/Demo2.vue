<template>
  <div>
    <vxe-form
      title-width="120"
      :data="formData"
    >
      <vxe-form-item title="商品名称" field="name" span="24" :item-render="{}">
        <template #default>
          <a-input v-model="formData.name"></a-input>
        </template>
      </vxe-form-item>
      <vxe-form-item title="销售渠道" field="sex" span="24" :item-render="{}">
        <template #default>
          <a-select v-model="formData.sex">
            <a-select-option v-for="(item, index) in sexOptions" :key="index" :label="item.label" :value="item.value"></a-select-option>
          </a-select>
        </template>
      </vxe-form-item>
      <vxe-form-item title="销售渠道（多选）" field="sexList" span="24" :item-render="{}">
        <template #default>
          <a-select v-model="formData.sexList" mode="multiple">
            <a-select-option v-for="(item, index) in sexOptions" :key="index" :label="item.label" :value="item.value"></a-select-option>
          </a-select>
        </template>
      </vxe-form-item>
      <vxe-form-item title="商品品类" field="type" span="24" :item-render="{}">
        <template #default>
          <a-select v-model="formData.type">
            <a-select-opt-group v-for="(item, i) in typeOptions" :key="i" :label="item.label">
              <a-select-option v-for="(child, j) in item.options" :key="j" :label="child.label" :value="child.value"></a-select-option>
            </a-select-opt-group>
          </a-select>
        </template>
      </vxe-form-item>
      <vxe-form-item title="商品品类（多选）" field="typeList" span="24" :item-render="{}">
        <template #default>
          <a-select v-model="formData.typeList" mode="multiple">
            <a-select-opt-group v-for="(item, i) in typeOptions" :key="i" :label="item.label">
              <a-select-option v-for="(child, j) in item.options" :key="j" :label="child.label" :value="child.value"></a-select-option>
            </a-select-opt-group>
          </a-select>
        </template>
      </vxe-form-item>
      <vxe-form-item align="center" span="24">
        <template #default>
          <a-button html-type="reset">重置</a-button>
          <a-button html-type="submit" type="primary">提交</a-button>
        </template>
      </vxe-form-item>
    </vxe-form>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

interface FormDataVO {
  name: string
  nickname: string
  sex: string
  sexList: string[]
  type: string
  typeList: string[]
}

const sexOptions = ref([
  { label: '线下', value: '线下' },
  { label: '线上', value: '线上' }
])

const typeOptions = ref([
  {
    label: '数码产品',
    value: '1',
    options: [
      { label: '手机', value: '1-1' },
      { label: '笔记本', value: '1-2' }
    ]
  },
  {
    label: '家用电器',
    value: '2',
    options: [
      { label: '空调', value: '2-1' },
      { label: '冰箱', value: '2-2' }
    ]
  }
])

const formData = ref<FormDataVO>({
  name: '无线蓝牙耳机',
  nickname: 'SKU-10001',
  sex: '',
  sexList: [],
  type: '',
  typeList: []
})
</script>
