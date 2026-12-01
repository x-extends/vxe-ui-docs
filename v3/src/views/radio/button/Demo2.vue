<template>
  <div>
    <vxe-radio-group v-model="val1" vertical>
      <vxe-radio-button checked-value="1" content="按钮1"></vxe-radio-button>
      <vxe-radio-button checked-value="2" content="按钮2"></vxe-radio-button>
      <vxe-radio-button checked-value="3" content="按钮3"></vxe-radio-button>
    </vxe-radio-group>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: null
    }
  }
})
</script>
