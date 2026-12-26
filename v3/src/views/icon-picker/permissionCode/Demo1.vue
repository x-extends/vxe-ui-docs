<template>
  <div>
    <vxe-icon-picker v-model="val1" permission-code="HomePage"></vxe-icon-picker>
    <vxe-icon-picker v-model="val2" permission-code="UserManagePage"></vxe-icon-picker>
    <vxe-icon-picker v-model="val3" permission-code="UserDownloadPage"></vxe-icon-picker>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 'vxe-icon-home',
      val2: 'vxe-icon-home',
      val3: 'vxe-icon-home'
    }
  }
})
</script>
