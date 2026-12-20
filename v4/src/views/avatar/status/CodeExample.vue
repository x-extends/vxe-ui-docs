<template>
  <div>
    <CodeLight path="avatar/status/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="状态颜色">
          <div>通过 <ApiLink name="avatar" prop="status" /> 设置状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/status/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="圆形">
          <div>通过 <ApiLink name="avatar" prop="status" /> 设置状态颜色，<ApiLink name="avatar" prop="circle" /> 设置为圆形头像</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/status/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="图标">
          <div>通过 <ApiLink name="avatar" prop="status" /> 设置状态颜色，<ApiLink name="avatar" prop="circle" /> 设置为圆形头像</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
