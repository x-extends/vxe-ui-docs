<template>
  <div>
    <CodeLight path="notice-bar/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarStatus')">
          <div>通过 <ApiLink name="notice-bar" prop="status" /> 设置状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
