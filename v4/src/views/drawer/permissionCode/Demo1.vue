<template>
  <div>
    <vxe-button content="点击弹出（有权限）" @click="val1 = true"></vxe-button>
    <vxe-drawer v-model="val1" :width="600" permission-code="HomePage">
      <template #default>
        <div>抽屉内容</div>
      </template>
    </vxe-drawer>

    <vxe-button content="点击弹出（权限被禁用）" @click="val2 = true"></vxe-button>
    <vxe-drawer v-model="val2" :width="600" permission-code="AddUserBtn1">
      <template #default>
        <div>抽屉内容</div>
      </template>
    </vxe-drawer>

    <vxe-button content="点击弹出（无权限显示）" @click="val3 = true"></vxe-button>
    <vxe-drawer v-model="val3" :width="600" permission-code="UserDownloadPage">
      <template #default>
        <div>抽屉内容</div>
      </template>
    </vxe-drawer>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(false)
const val2 = ref(false)
const val3 = ref(false)
</script>
