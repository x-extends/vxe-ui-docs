<template>
  <div>
    <CodeLight path="avatar/size/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="尺寸大小">
          <div>通过 <ApiLink name="avatar" prop="size" /> 来设置尺寸大小</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/size/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="圆形头像">
          <div>通过 <ApiLink name="avatar" prop="size" /> 设置尺寸大小，<ApiLink name="avatar" prop="circle" /> 设置为圆形头像</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
