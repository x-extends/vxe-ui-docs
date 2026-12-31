<template>
  <div>
    <vxe-slider v-model="val1" show-input style="margin-bottom: 12px;"></vxe-slider>
    <vxe-slider v-model="val2" range show-input style="margin-bottom: 12px;"></vxe-slider>
    <vxe-slider v-model="val3" show-input :input-config="{ width: 90, placeholder: '请输入' }" style="margin-bottom: 12px;"></vxe-slider>
    <vxe-slider v-model="val4" show-input :input-config="{ width: 100, min: 0, max: 100, step: 10 }"></vxe-slider>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 30,
      val2: [10, 60],
      val3: 50,
      val4: 30
    }
  }
})
</script>
