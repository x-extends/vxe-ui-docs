<template>
  <div>
    <CodeLight path="list/drag/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDragIcon')">
          <div>通过 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="icon" /> 设置自定义的拖拽按钮图标，示例中使用了 vxe-icon-sort</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
