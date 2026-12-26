<template>
  <div>
    <vxe-date-range-picker v-model="val1" placeholder="选择日期范围" permission-code="HomePage"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val2" placeholder="选择日期范围" permission-code="UserManagePage"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val3" placeholder="选择日期范围" permission-code="UserDownloadPage"></vxe-date-range-picker>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: '2026-08-15,2026-09-02',
      val2: '2026-08-15,2026-09-02',
      val3: '2026-08-15,2026-09-02'
    }
  }
})
</script>
