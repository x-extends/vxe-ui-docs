<template>
  <div>
    <CodeLight path="avatar/content/Demo1">
      <template #tip>
        <!--文字内容-->
        <vxe-tip status="primary" :title="$t('app.compMenu.avatarContent')">
          <div>通过 <ApiLink name="avatar" prop="content" /> 设置文字内容头像</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
