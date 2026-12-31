<template>
  <div>
    <vxe-date-range-picker v-model="val1" placeholder="特大尺寸" size="xlarge"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val2" placeholder="大型尺寸" size="large"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val3" placeholder="默认尺寸"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val4" placeholder="中等尺寸" size="medium"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val5" placeholder="小型尺寸" size="small"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val6" placeholder="超小尺寸" size="mini"></vxe-date-range-picker>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: '2026-08-15,2026-09-02',
      val2: '2026-08-15,2026-09-02',
      val3: '2026-08-15,2026-09-02',
      val4: '2026-08-15,2026-09-02',
      val5: '2026-08-15,2026-09-02',
      val6: '2026-08-15,2026-09-02'
    }
  }
})
</script>
