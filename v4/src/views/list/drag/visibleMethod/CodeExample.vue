<template>
  <div>
    <CodeLight path="list/drag/visibleMethod/Demo1">
      <template #tip>
        <!--拖拽按钮可视-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDragVisibleMethod')">
          <div>通过 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="visibleMethod" /> 控制拖拽按钮是否显示，示例中主键为 10004、10005 的行不显示拖拽按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
