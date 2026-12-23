<template>
  <div>
    <CodeLight path="list/drag/crossList/Demo1">
      <template #tip>
        <!--跨列表拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDragDragCrossList')">
          <div>开启 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="isCrossListDrag" /> 后，多个列表组件之间可以互相拖拽行，示例中三个列表均启用了跨列表拖拽，可以点击获取数据按钮查看各列表的数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
