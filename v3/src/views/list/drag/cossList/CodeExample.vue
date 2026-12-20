<template>
  <div>
    <CodeLight path="list/drag/cossList/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="跨列表拖拽">
          <div>开启 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="isCrossListDrag" /> 后，多个列表组件之间可以互相拖拽行，示例中三个列表均启用了跨列表拖拽，可以点击获取数据按钮查看各列表的数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
