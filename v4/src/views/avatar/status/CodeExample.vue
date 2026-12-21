<template>
  <div>
    <CodeLight path="avatar/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.avatarStatus')">
          <div>通过 <ApiLink name="avatar" prop="status" /> 设置状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/status/Demo2">
      <template #tip>
        <!--圆形-->
        <vxe-tip status="primary" :title="$t('app.compTips.avatarStatusD21')">
          <div>通过 <ApiLink name="avatar" prop="status" /> 设置状态颜色，<ApiLink name="avatar" prop="circle" /> 设置为圆形头像</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/status/Demo3">
      <template #tip>
        <!--图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.avatarStatusD31')">
          <div>通过 <ApiLink name="avatar" prop="status" /> 设置状态颜色，通过 <ApiLink name="avatar" prop="icon" /> 设置图标头像</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
