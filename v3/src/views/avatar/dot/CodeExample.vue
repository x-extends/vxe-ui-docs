<template>
  <div>
    <CodeLight path="avatar/dot/Demo1">
      <template #tip>
        <!--小圆点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.avatarDot')">
          <div>通过 <ApiLink name="avatar" prop="dot" /> 在头像上显示小圆点标记</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/dot/Demo2">
      <template #tip>
        <!--图片头像-->
        <vxe-tip status="primary" :title="$t('app.compTips.avatarDotD21')">
          <div>通过 <ApiLink name="avatar" prop="dot" /> 在图片头像上显示小圆点标记</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/dot/Demo3">
      <template #tip>
        <!--圆形头像-->
        <vxe-tip status="primary" :title="$t('app.compTips.avatarDotD31')">
          <div>通过 <ApiLink name="avatar" prop="dot" /> 显示小圆点标记，<ApiLink name="avatar" prop="circle" /> 设置为圆形头像</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
