<template>
  <div>
    <CodeLight path="segmented/template/default/Demo1">
      <template #tip>
        <!--自定义内容模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.segmentedTemplateDefault')">
          <div>通过自定义插槽实现内容模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
