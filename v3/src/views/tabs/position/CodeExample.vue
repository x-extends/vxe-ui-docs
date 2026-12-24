<template>
  <div>
    <CodeLight path="tabs/position/Demo1">
      <template #tip>
        <!--页签显示位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsRoundPosition')">
          <div>通过 <ApiLink name="tabs" prop="position" /> 来设置页签显示位置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/position/Demo2">
      <template #tip>
        <!--卡片风格的页签-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsPositionD21')">
          <div>通过 <ApiLink name="tabs" prop="position" /> 设置位置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/position/Demo3">
      <template #tip>
        <!--卡片风格-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsPositionD31')">
          <div>带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/position/Demo4">
      <template #tip>
        <!--圆角边框背景-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsPositionD41')">
          <div>带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
