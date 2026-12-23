<template>
  <div>
    <CodeLight path="list/template/dragTip/Demo1">
      <template #tip>
        <!--自定义拖拽提示模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listTemplateDragTip')">
          <div>通过 drag-tip 插槽自定义拖拽时的提示内容，插槽参数包含当前行数据与默认提示文本，示例中拖拽行时显示「移动行：标签」，需配合 <ApiLink name="list" prop="drag-config" /> 启用拖拽使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
