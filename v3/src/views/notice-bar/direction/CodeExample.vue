<template>
  <div>
    <CodeLight path="notice-bar/direction/Demo1">
      <template #tip>
        <!--滚动方向-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarDirection')">
          <div>向左滚动</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.noticeBarDirectionD12')">
          <div>横向支持左右滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/direction/Demo2">
      <template #tip>
        <!--向右滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.noticeBarDirectionD21')">
          <div>通过 <ApiLink name="notice-bar" prop="direction" /> 设置滚动方向</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/direction/Demo3">
      <template #tip>
        <!--向上滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.noticeBarDirectionD31')">
          <div>通过 <ApiLink name="notice-bar" prop="vertical" /> 和 <ApiLink name="notice-bar" prop="direction" /> 设置向上滚动</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.noticeBarDirectionD32')">
          <div>垂直支持上下滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/direction/Demo4">
      <template #tip>
        <!--向下滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.noticeBarDirectionD41')">
          <div>通过 <ApiLink name="notice-bar" prop="vertical" /> 和 <ApiLink name="notice-bar" prop="direction" /> 设置向下滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
