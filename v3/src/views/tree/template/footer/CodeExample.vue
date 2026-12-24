<template>
  <div>
    <CodeLight path="tree/template/footer/Demo1">
      <template #tip>
        <!--自定义尾部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeTemplateFooter')">
          <div>通过 footer 插槽自定义树底部区域，示例中放置了公告栏提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
