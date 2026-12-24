<template>
  <div>
    <CodeLight path="tree/drag/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragIcon')">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="icon" /> 设置自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
