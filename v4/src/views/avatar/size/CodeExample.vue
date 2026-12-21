<template>
  <div>
    <CodeLight path="avatar/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.avatarSize')">
          <div>通过 <ApiLink name="avatar" prop="size" /> 来设置尺寸大小</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="avatar/size/Demo2">
      <template #tip>
        <!--圆形头像-->
        <vxe-tip status="primary" :title="$t('app.compTips.avatarSizeD21')">
          <div>通过 <ApiLink name="avatar" prop="size" /> 设置尺寸大小，<ApiLink name="avatar" prop="circle" /> 设置为圆形头像</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
