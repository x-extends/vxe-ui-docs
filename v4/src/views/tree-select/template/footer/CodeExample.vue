<template>
  <div>
    <CodeLight path="tree-select/template/footer/Demo1">
      <template #tip>
        <!--自定义尾部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectTemplateFooter')">
          <div>通过自定义插槽实现尾部槽模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
