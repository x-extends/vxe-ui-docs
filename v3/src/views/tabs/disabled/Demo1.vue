<template>
  <div>
    <vxe-tabs>
      <vxe-tab-pane title="标题1" name="1">
        <template #default>内容1</template>
      </vxe-tab-pane>
      <vxe-tab-pane title="标题2（禁用）" name="2" disabled>
        <template #default>内容2</template>
      </vxe-tab-pane>
      <vxe-tab-pane title="标题3" name="3">
        <template #default>内容3</template>
      </vxe-tab-pane>
      <vxe-tab-pane title="标题4（禁用）" name="4" disabled>
        <template #default>内容4</template>
      </vxe-tab-pane>
      <vxe-tab-pane title="标题5" name="5">
        <template #default>内容5</template>
      </vxe-tab-pane>
    </vxe-tabs>
  </div>
</template>
