<template>
  <div>
    <CodeLight path="avatar/icon/Demo1">
      <template #tip>
        <!--图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.avatarIcon')">
          <div>通过 <ApiLink name="avatar" prop="icon" /> 设置图标头像</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
