<template>
  <div>
    <vxe-switch v-model="val1" permission-code="HomePage"></vxe-switch>
    <vxe-switch v-model="val2" permission-code="UserManagePage"></vxe-switch>
    <vxe-switch v-model="val3" permission-code="UserDownloadPage"></vxe-switch>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: true,
      val2: false,
      val3: false
    }
  }
})
</script>
