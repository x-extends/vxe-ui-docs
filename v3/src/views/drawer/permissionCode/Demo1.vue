<template>
  <div>
    <vxe-button content="点击弹出" @click="val1 = true"></vxe-button>
    <vxe-drawer v-model="val1" :width="600" permission-code="HomePage">
      <template #default>
        <div>抽屉内容</div>
      </template>
    </vxe-drawer>

    <vxe-button content="点击弹出" @click="val2 = true"></vxe-button>
    <vxe-drawer v-model="val2" :width="600" permission-code="UserManagePage">
      <template #default>
        <div>抽屉内容</div>
      </template>
    </vxe-drawer>

    <vxe-button content="点击弹出" @click="val3 = true"></vxe-button>
    <vxe-drawer v-model="val3" :width="600" permission-code="UserDownloadPage">
      <template #default>
        <div>抽屉内容（无权限显示）</div>
      </template>
    </vxe-drawer>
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
