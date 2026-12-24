<template>
  <div>
    <CodeLight path="tabs/card/Demo1">
      <template #tip>
        <!--样式 - 卡片风格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsCard')">
          <div>演示 <ApiLink name="tabs" /> 的卡片风格的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/card/Demo2">
      <template #tip>
        <!--带间距-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsCardD21')">
          <div>演示 <ApiLink name="tabs" /> 的带间距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
