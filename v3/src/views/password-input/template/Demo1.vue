<template>
  <div>
    <vxe-password-input v-model="val1" placeholder="自定义前缀插槽">
      <template #prefix>
        <vxe-icon name="lock-fill"></vxe-icon>
      </template>
    </vxe-password-input>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: ''
    }
  }
})
</script>
