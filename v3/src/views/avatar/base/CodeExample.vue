<template>
  <div>
    <CodeLight path="avatar/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.avatarBase')">
          <div>通过 <ApiLink name="avatar" prop="src" /> 设置头像图片</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
