<template>
  <div>
    <CodeLight path="tree/template/dragTip/Demo1">
      <template #tip>
        <!--自定义拖拽提示模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeTemplateDragTip')">
          <div>通过 drag-tip 插槽自定义拖拽提示模板，示例中显示当前移动行的名称</div>
          <div>示例开启 <ApiLink name="tree" prop="drag" /> 与 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isToChildDrag" />，拖拽时按住 Ctrl 键可移动到子级，提示文案中对此做了说明</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
