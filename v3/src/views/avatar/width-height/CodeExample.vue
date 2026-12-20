<template>
  <div>
    <CodeLight path="avatar/width-height/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="宽度">
          <div>通过 <ApiLink name="avatar" prop="width" /> 设置头像宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/width-height/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="高度">
          <div>通过 <ApiLink name="avatar" prop="height" /> 设置头像高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
