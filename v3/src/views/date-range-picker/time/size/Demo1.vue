<template>
  <div>
    <vxe-date-range-picker v-model="val1" type="time" placeholder="特大尺寸" size="xlarge"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val2" type="time" placeholder="大型尺寸" size="large"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val3" type="time" placeholder="默认尺寸"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val4" type="time" placeholder="中等尺寸" size="medium"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val5" type="time" placeholder="小型尺寸" size="small"></vxe-date-range-picker>
    <vxe-date-range-picker v-model="val6" type="time" placeholder="超小尺寸" size="mini"></vxe-date-range-picker>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: '',
      val2: '',
      val3: '',
      val4: '',
      val5: '',
      val6: ''
    }
  }
})
</script>
