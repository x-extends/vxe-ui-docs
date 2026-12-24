<template>
  <div>
    <CodeLight path="notice-bar/loop/Demo1">
      <template #tip>
        <!--循环滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarLoop')">
          <div>通过设置 <ApiLink name="notice-bar" prop="loop" /> 是否循环滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/loop/Demo2">
      <template #tip>
        <!--向右滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.noticeBarLoopD21')">
          <div>通过 <ApiLink name="notice-bar" prop="loop" /> 设置循环播放</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
