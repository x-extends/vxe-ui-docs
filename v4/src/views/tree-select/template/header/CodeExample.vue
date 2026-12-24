<template>
  <div>
    <CodeLight path="tree-select/template/header/Demo1">
      <template #tip>
        <!--自定义头部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectTemplateHeader')">
          <div>通过自定义插槽实现头部槽模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
