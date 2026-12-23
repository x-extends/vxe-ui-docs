<template>
  <div>
    <CodeLight path="list/drag/disabledMethod/Demo1">
      <template #tip>
        <!--禁用拖拽按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDragDisabledMethod')">
          <div>通过 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="disabledMethod" /> 控制拖拽按钮是否禁用，示例中主键为 10004、10005 的行的拖拽按钮被禁用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
