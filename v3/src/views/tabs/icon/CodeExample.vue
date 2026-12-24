<template>
  <div>
    <CodeLight path="tabs/icon/Demo1">
      <template #tip>
        <!--页签图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsIcon')">
          <div>通过 <ApiLink name="tabs" prop="icon" /> 来自定义页签图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/icon/Demo2">
      <template #tip>
        <!--卡片风格的页签-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsIconD21')">
          <div>演示 <ApiLink name="tabs" /> 的卡片风格的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/icon/Demo3">
      <template #tip>
        <!--卡片风格-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsIconD31')">
          <div>带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/icon/Demo4">
      <template #tip>
        <!--圆角边框背景-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsIconD41')">
          <div>带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
