<template>
  <div>
    <vxe-button content="点击弹出" @click="val1 = true"></vxe-button>
    <vxe-modal v-model="val1" :width="600" :height="400" permission-code="HomePage">
      <template #default>
        <div>基础窗口使用</div>
      </template>
    </vxe-modal>

    <vxe-button content="点击弹出" @click="val2 = true"></vxe-button>
    <vxe-modal v-model="val2" :width="600" :height="400" permission-code="UserManagePage">
      <template #default>
        <div>基础窗口使用</div>
      </template>
    </vxe-modal>

    <vxe-button content="点击弹出" @click="val3 = true"></vxe-button>
    <vxe-modal v-model="val3" :width="600" :height="400" permission-code="UserDownloadPage">
      <template #default>
        <div>基础窗口使用（无权限显示）</div>
      </template>
    </vxe-modal>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(false)
const val2 = ref(false)
const val3 = ref(false)
</script>
