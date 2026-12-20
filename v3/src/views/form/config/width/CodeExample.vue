<template>
  <div>
    <CodeLight path="form/config/width/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="标题宽度">
          <div>默认自适应内容宽度</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>需要注意的是标题宽度设置仅对左右布局时有效</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/width/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="固定宽度">
          <div>固定宽度，通过 <ApiLink name="form" prop="title-width" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/width/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="自适应宽度">
          <div>标题宽度支持自适应 <ApiLink name="form" prop="title-width" />='auto'，会自适应调整为最大的宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
