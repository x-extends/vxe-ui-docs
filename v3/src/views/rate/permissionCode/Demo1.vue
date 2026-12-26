<template>
  <div>
    <vxe-rate v-model="val1" permission-code="HomePage"></vxe-rate>
    <vxe-rate v-model="val2" permission-code="UserManagePage"></vxe-rate>
    <vxe-rate v-model="val3" permission-code="UserDownloadPage"></vxe-rate>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 2,
      val2: 2,
      val3: 2
    }
  }
})
</script>
