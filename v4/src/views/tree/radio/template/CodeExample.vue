<template>
  <div>
    <CodeLight path="tree/radio/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeRadioTemplate')">
          <div>通过 title 插槽自定义节点标题内容，通过 extra 插槽自定义节点右侧的附加内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
