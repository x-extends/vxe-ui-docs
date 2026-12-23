<template>
  <div>
    <CodeLight path="list/drag/showGuidesStatus/Demo1">
      <template #tip>
        <!--拖拽辅助样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDragShowGuidesStatus')">
          <div>通过 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="showGuidesStatus" /> 控制是否显示拖拽辅助状态，通过 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="animation" /> 控制是否显示拖拽动画，示例中通过开关动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
