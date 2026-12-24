<template>
  <div>
    <CodeLight path="tree/template/header/Demo1">
      <template #tip>
        <!--自定义头部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeTemplateHeader')">
          <div>通过 header 插槽自定义树头部区域，示例中放置了公告栏提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
