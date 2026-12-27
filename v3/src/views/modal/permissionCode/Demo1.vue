<template>
  <div>
    <vxe-button content="点击弹出（有权限）" @click="val1 = true"></vxe-button>
    <vxe-modal v-model="val1" :width="600" :height="400" permission-code="HomePage">
      <template #default>
        <div>基础窗口使用</div>
      </template>
    </vxe-modal>

    <vxe-button content="点击弹出（权限被禁用）" @click="val2 = true"></vxe-button>
    <vxe-modal v-model="val2" :width="600" :height="400" permission-code="AddUserBtn1">
      <template #default>
        <div>基础窗口使用</div>
      </template>
    </vxe-modal>

    <vxe-button content="点击弹出（无权限显示）" @click="val3 = true"></vxe-button>
    <vxe-modal v-model="val3" :width="600" :height="400" permission-code="UserDownloadPage">
      <template #default>
        <div>基础窗口使用</div>
      </template>
    </vxe-modal>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: false,
      val2: false,
      val3: false
    }
  }
})
</script>
