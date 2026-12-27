<template>
  <div>
    <p>
      <vxe-segmented v-model="val1" :options="optList" permission-code="HomePage" title="有权限"></vxe-segmented>
    </p>

    <p>
      <vxe-segmented v-model="val2" :options="optList" permission-code="AddUserBtn1" title="权限被禁用"></vxe-segmented>
    </p>

    <p>
      <vxe-segmented v-model="val3" :options="optList" permission-code="UserDownloadPage" title="无权限显示"></vxe-segmented>
    </p>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    const val1 = '1'
    const val2 = '2'
    const val3 = '3'

    const optList = [
      { label: '选项1', value: '1' },
      { label: '选项2', value: '2' },
      { label: '选项3', value: '3' }
    ]

    return {
      val1,
      val2,
      val3,
      optList
    }
  }
})
</script>
