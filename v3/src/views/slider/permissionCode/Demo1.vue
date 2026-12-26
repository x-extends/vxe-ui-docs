<template>
  <div>
    <vxe-slider v-model="val1" permission-code="HomePage"></vxe-slider>
    <vxe-slider v-model="val2" permission-code="UserManagePage"></vxe-slider>
    <vxe-slider v-model="val3" permission-code="UserDownloadPage"></vxe-slider>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 10,
      val2: 30,
      val3: 50
    }
  }
})
</script>
