<template>
  <div>
    <CodeLight path="avatar/circle/Demo1">
      <template #tip>
        <!--圆形-->
        <vxe-tip status="primary" :title="$t('app.compMenu.avatarCircle')">
          <div>通过 <ApiLink name="avatar" prop="circle" /> 设置头像为圆形</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
