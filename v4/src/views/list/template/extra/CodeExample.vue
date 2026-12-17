<template>
  <div>
    <CodeLight path="list/template/extra/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义右侧插槽模板">
          <div>通过 extra 插槽自定义列表行右侧的内容，插槽参数可以获取当前行数据，示例中为每一行添加了查看链接与删除按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
