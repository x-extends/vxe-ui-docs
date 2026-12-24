<template>
  <div>
    <CodeLight path="tabs/showContent/Demo1">
      <template #tip>
        <!--是否显示面板内容-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsRoundShowContent')">
          <div>通过 <ApiLink name="tabs" prop="show-body" />=false 来关闭面板内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/showContent/Demo2">
      <template #tip>
        <!--卡片风格的页签-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsShowContentD21')">
          <div>演示 <ApiLink name="tabs" /> 的卡片风格的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/showContent/Demo3">
      <template #tip>
        <!--卡片风格-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsShowContentD31')">
          <div>带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/showContent/Demo4">
      <template #tip>
        <!--圆角边框背景-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsShowContentD41')">
          <div>带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
