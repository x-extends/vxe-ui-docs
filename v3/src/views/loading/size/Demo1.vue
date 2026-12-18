<template>
  <div>
    <div style="height: 120px;position: relative;">
      <vxe-loading v-model="loading" :show-icon="false" size="xlarge"></vxe-loading>
    </div>
    <div style="height: 120px;position: relative;">
      <vxe-loading v-model="loading" :show-icon="false" size="large"></vxe-loading>
    </div>
    <div style="height: 120px;position: relative;">
      <vxe-loading v-model="loading" :show-icon="false"></vxe-loading>
    </div>
    <div style="height: 120px;position: relative;">
      <vxe-loading v-model="loading" :show-icon="false" size="medium"></vxe-loading>
    </div>
    <div style="height: 120px;position: relative;">
      <vxe-loading v-model="loading" :show-icon="false" size="small"></vxe-loading>
    </div>
    <div style="height: 120px;position: relative;">
      <vxe-loading v-model="loading" :show-icon="false" size="mini"></vxe-loading>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      loading: true
    }
  }
})
</script>
