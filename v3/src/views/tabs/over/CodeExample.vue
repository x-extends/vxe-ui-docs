<template>
  <div>
    <CodeLight path="tabs/over/Demo1">
      <template #tip>
        <!--页签超出可滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsOver')">
          <div>通过 <ApiLink name="tabs" prop="width" /> 设置宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/over/Demo2">
      <template #tip>
        <!--卡片风格的页签-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsOverD21')">
          <div>演示 <ApiLink name="tabs" /> 的卡片风格的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/over/Demo3">
      <template #tip>
        <!--卡片风格-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsOverD31')">
          <div>带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/over/Demo4">
      <template #tip>
        <!--圆角边框背景-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsOverD41')">
          <div>带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
