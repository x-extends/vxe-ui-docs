<template>
  <div>
    <CodeLight path="tree/drag/visibleMethod/Demo1">
      <template #tip>
        <!--拖拽按钮可视-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragVisibleMethod')">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="visibleMethod" /> 控制拖拽按钮是否允许显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
