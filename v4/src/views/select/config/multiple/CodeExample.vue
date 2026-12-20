<template>
  <div>
    <CodeLight path="select/config/multiple/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="多选"></vxe-tip>
        <vxe-tip status="error" title="注意事项">
          需要注意，value 值不能包含逗号，逗号属于分割值
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/config/multiple/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="最大显示数量">
          当已选很多时，可以设置最多显示多少个已选
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
