<template>
  <div>
    <CodeLight path="notice-bar/horizontal/Demo1">
      <template #tip>
        <!--横向滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarHorizontal')">
          <div>演示 <ApiLink name="notice-bar" /> 的横向滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
