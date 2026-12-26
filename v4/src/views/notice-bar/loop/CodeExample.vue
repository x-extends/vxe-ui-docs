<template>
  <div>
    <CodeLight path="notice-bar/loop/Demo1">
      <template #tip>
        <!--循环滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarLoop')">
          <div>通过 <ApiLink name="notice-bar" prop="loop" /> 设置是否循环滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/loop/Demo2">
      <template #tip>
        <!--向右滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.noticeBarLoopD21')">
          <div>通过 <ApiLink name="notice-bar" prop="loop" /> 和 <ApiLink name="notice-bar" prop="direction" /> 设置向右循环滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/loop/Demo3">
      <template #tip>
        <!--向上滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.noticeBarLoopD31')">
          <div>通过 <ApiLink name="notice-bar" prop="loop" /> 和 <ApiLink name="notice-bar" prop="vertical" /> 设置向上循环滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/loop/Demo4">
      <template #tip>
        <!--向下滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.noticeBarLoopD41')">
          <div>通过 <ApiLink name="notice-bar" prop="loop" /> 和 <ApiLink name="notice-bar" prop="vertical" /> 设置向下循环滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
