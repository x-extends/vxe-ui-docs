<template>
  <div>
    <CodeLight path="notice-bar/vertical/Demo1">
      <template #tip>
        <!--垂直滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarVertical')">
          <div>通过 <ApiLink name="notice-bar" prop="vertical" /> 开启垂直滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
