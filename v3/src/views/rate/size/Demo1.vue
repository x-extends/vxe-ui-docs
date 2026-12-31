<template>
  <div>
    <div>
      <vxe-rate v-model="val1" size="xlarge"></vxe-rate>
    </div>
    <div>
      <vxe-rate v-model="val2" size="large"></vxe-rate>
    </div>
    <div>
      <vxe-rate v-model="val3"></vxe-rate>
    </div>
    <div>
      <vxe-rate v-model="val4" size="medium"></vxe-rate>
    </div>
    <div>
      <vxe-rate v-model="val5" size="small"></vxe-rate>
    </div>
    <div>
      <vxe-rate v-model="val6" size="mini"></vxe-rate>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 1,
      val2: 2,
      val3: 1,
      val4: 2,
      val5: 3,
      val6: 4
    }
  }
})
</script>
