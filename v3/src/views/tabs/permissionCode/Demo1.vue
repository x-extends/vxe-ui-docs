<template>
  <div>
    <vxe-tabs v-model="selectTab" padding>
      <vxe-tab-pane title="标题1" name="1" permission-code="HomePage">
        <template #default>内容1</template>
      </vxe-tab-pane>
      <vxe-tab-pane title="标题2" name="2" permission-code="UserManagePage">
        <template #default>内容2</template>
      </vxe-tab-pane>
      <vxe-tab-pane title="标题3（无权限显示）" name="3" permission-code="UserDownloadPage">
        <template #default>内容3</template>
      </vxe-tab-pane>
    </vxe-tabs>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      selectTab: '1'
    }
  }
})
</script>
