<template>
  <div>
    <div>
      <vxe-switch v-model="showAlert"></vxe-switch>
    </div>
    <vxe-alert v-if="showAlert" title="标题" status="info" show-icon show-close @close="closeAlert">
      监听 close 事件后，通过开关控制显示隐藏
    </vxe-alert>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      showAlert: true
    }
  },
  methods: {
    closeAlert () {
      this.showAlert = false
    }
  }
})
</script>
