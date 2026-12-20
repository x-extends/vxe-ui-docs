<template>
  <div>
    <CodeLight path="list/other/listTransfer/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="实现列表穿梭框选择">
          <div>实现列表穿梭框选择，支持点击选择或者跨列表直接拖拽，示例中两个列表均开启了 <ApiLink name="list" prop="show-checkbox" />，通过中间的按钮将勾选的数据在两个列表之间移动</div>
        </vxe-tip>
        <vxe-tip status="error" title="主键要求">
          <div>跨列表拖拽需要确保数据主键不重复，通过 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="keyField" /> 指定主键字段名</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
