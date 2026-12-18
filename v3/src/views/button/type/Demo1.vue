<template>
  <div>
    <form @submit.prevent="submitEvent" @reset.prevent="resetEvent">
      <div style="margin-bottom: 12px;">
        <vxe-input v-model="inputVal" placeholder="请输入内容"></vxe-input>
      </div>
      <vxe-button type="submit" status="primary" content="提交"></vxe-button>
      <vxe-button type="reset" content="重置"></vxe-button>
    </form>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    return {
      inputVal: ''
    }
  },
  methods: {
    submitEvent () {
      VxeUI.modal.message({ content: `提交了表单：${this.inputVal || '（空）'}`, status: 'success' })
    },
    resetEvent () {
      this.inputVal = ''
      VxeUI.modal.message({ content: '重置了表单', status: 'info' })
    }
  }
})
</script>
