<template>
  <div>
    <CodeLight path="notice-bar/direction/Demo1">
      <template #tip>
        <!--滚动方向-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarDirection')">
          <div>向左滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/direction/Demo2">
      <template #tip>
        <!--向右滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.noticeBarDirectionD21')">
          <div>通过 <ApiLink name="notice-bar" prop="direction" /> 设置排列方向</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
