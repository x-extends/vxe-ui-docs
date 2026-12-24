<template>
  <div>
    <CodeLight path="tag/template/closeIcon/Demo1">
      <template #tip>
        <!--自定义关闭图标模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tagTemplateCloseIcon')">
          <div>通过自定义插槽实现关闭图标模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
