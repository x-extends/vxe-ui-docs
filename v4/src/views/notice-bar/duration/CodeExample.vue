<template>
  <div>
    <CodeLight path="notice-bar/duration/Demo1">
      <template #tip>
        <!--动画时间-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarDuration')">
          <div>可以通过 <ApiLink name="notice-bar" prop="duration" />='15s' 设置动画时间来自定义控制速度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/duration/Demo2">
      <template #tip>
        <!--滚动速度-->
        <vxe-tip status="primary" :title="$t('app.compTips.noticeBarDurationD21')">
          <div>设置越长时间，滚动速度就越慢</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
