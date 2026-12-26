<template>
  <div>
    <vxe-color-picker v-model="val1" permission-code="HomePage"></vxe-color-picker>
    <vxe-color-picker v-model="val2" permission-code="UserManagePage"></vxe-color-picker>
    <vxe-color-picker v-model="val3" permission-code="UserDownloadPage"></vxe-color-picker>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: '#5467D6',
      val2: '#5467D6',
      val3: '#5467D6'
    }
  }
})
</script>
