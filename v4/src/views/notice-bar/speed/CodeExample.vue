<template>
  <div>
    <CodeLight path="notice-bar/speed/Demo1">
      <template #tip>
        <!--滚动速度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarSpeed')">
          <div>低速模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/speed/Demo2">
      <template #tip>
        <!--默认速度-->
        <vxe-tip status="primary" :title="$t('app.compTips.noticeBarSpeedD21')">
          <div>演示 <ApiLink name="notice-bar" /> 的默认速度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/speed/Demo3">
      <template #tip>
        <!--快速模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.noticeBarSpeedD31')">
          <div>通过 <ApiLink name="notice-bar" prop="speed" /> 设置播放速度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
