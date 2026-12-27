<template>
  <div>
    <vxe-select v-model="val1" placeholder="请选择" permission-code="HomePage" title="有权限">
      <vxe-option v-for="num in 3" :key="num" :value="num" :label="`选项${num}`"></vxe-option>
    </vxe-select>
    <vxe-select v-model="val2" placeholder="请选择" permission-code="AddUserBtn1" title="权限被禁用">
      <vxe-option v-for="num in 3" :key="num" :value="num" :label="`选项${num}`"></vxe-option>
    </vxe-select>
    <vxe-select v-model="val3" placeholder="请选择" permission-code="UserDownloadPage" title="无权限显示">
      <vxe-option v-for="num in 3" :key="num" :value="num" :label="`选项${num}`"></vxe-option>
    </vxe-select>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: null,
      val2: null,
      val3: null
    }
  }
})
</script>
