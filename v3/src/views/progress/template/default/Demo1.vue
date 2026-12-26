<template>
  <div>
    <vxe-progress v-model="val1">
      <template #default="{ percentage }">
        <span>已完成 {{ percentage }}%</span>
      </template>
    </vxe-progress>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 55
    }
  }
})
</script>
