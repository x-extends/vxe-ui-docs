<template>
  <div>
    <CodeLight path="tree/template/empty/Demo1">
      <template #tip>
        <!--自定义空数据模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeTemplateEmpty')">
          <div>通过 empty 插槽自定义空数据时的提示内容，示例中树数据为空时显示「没有更多数据了！」</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
