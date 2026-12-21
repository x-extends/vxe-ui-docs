<template>
  <div>
    <CodeLight path="avatar/count/Demo1">
      <template #tip>
        <!--徽标数量-->
        <vxe-tip status="primary" :title="$t('app.compMenu.avatarCount')">
          <div>通过 <ApiLink name="avatar" prop="count" /> 设置徽标数量，超过 99 显示 99+</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/count/Demo2">
      <template #tip>
        <!--图片头像-->
        <vxe-tip status="primary" :title="$t('app.compTips.avatarCountD21')">
          <div>通过 <ApiLink name="avatar" prop="count" /> 在图片头像上设置徽标数量</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/count/Demo3">
      <template #tip>
        <!--圆形头像-->
        <vxe-tip status="primary" :title="$t('app.compTips.avatarCountD31')">
          <div>通过 <ApiLink name="avatar" prop="count" /> 设置徽标数量，<ApiLink name="avatar" prop="circle" /> 设置为圆形头像</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
