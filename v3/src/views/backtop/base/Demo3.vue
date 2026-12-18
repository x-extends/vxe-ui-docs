<template>
  <div>
    <div style="position: relative;">
      <div id="bBase3" style="height: 400px;overflow: auto;border: 1px solid red;">
        <div style="height: 150px;">内容111</div>
        <div style="height: 150px;">内容222</div>
        <div style="height: 150px;">内容333</div>
        <div style="height: 150px;">内容444</div>
        <div style="height: 150px;">内容555</div>
        <div style="height: 150px;">内容666</div>
        <div style="height: 150px;">内容777</div>
        <div style="height: 150px;">内容888</div>
      </div>
      <vxe-backtop target="#bBase3" @click="clickEvent"></vxe-backtop>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'

export default Vue.extend({
  methods: {
    clickEvent () {
      VxeUI.modal.message({ content: '已点击回到顶部按钮', status: 'info' })
    }
  }
})
</script>
