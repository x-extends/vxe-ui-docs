<template>
  <div>
    <CodeLight path="avatar/dot/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="小圆点">
          <div>通过 <ApiLink name="avatar" prop="dot" /> 在头像上显示小圆点标记</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/dot/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="图片头像">
          <div>通过 <ApiLink name="avatar" prop="dot" /> 在图片头像上显示小圆点标记</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/dot/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="圆形头像">
          <div>通过 <ApiLink name="avatar" prop="dot" /> 显示小圆点标记，<ApiLink name="avatar" prop="circle" /> 设置为圆形头像</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
