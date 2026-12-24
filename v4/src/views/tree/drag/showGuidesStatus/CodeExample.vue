<template>
  <div>
    <CodeLight path="tree/drag/showGuidesStatus/Demo1">
      <template #tip>
        <!--拖拽辅助样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragShowGuidesStatus')">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="showGuidesStatus" /> 关闭拖拽辅助样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
