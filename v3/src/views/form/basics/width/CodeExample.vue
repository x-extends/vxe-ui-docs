<template>
  <div>
    <CodeLight path="form/basics/width/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="标题宽度">
          默认自适应内容宽度
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          需要注意的是标题宽度设置仅对左右布局时有效
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/width/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="固定宽度">
          固定宽度，通过 <ApiLink name="form" prop="title-width" /> 设置
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/width/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="自适应宽度">
          标题宽度支持自适应 <ApiLink name="form" prop="title-width" />='auto'，会自适应调整为最大的宽度
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
