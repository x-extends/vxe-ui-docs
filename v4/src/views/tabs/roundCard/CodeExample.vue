<template>
  <div>
    <CodeLight path="tabs/roundCard/Demo1">
      <template #tip>
        <!--样式 - 圆角边框背景-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsRoundCard')">
          <div>演示 <ApiLink name="tabs" /> 的带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/roundCard/Demo2">
      <template #tip>
        <!--带间距-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsRoundCardD21')">
          <div>演示 <ApiLink name="tabs" /> 的带间距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
