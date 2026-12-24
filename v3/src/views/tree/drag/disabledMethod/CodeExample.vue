<template>
  <div>
    <CodeLight path="tree/drag/disabledMethod/Demo1">
      <template #tip>
        <!--禁用拖拽按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragDisabledMethod')">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="disabledMethod" /> 控制拖拽按钮是否禁用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
