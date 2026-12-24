<template>
  <div>
    <CodeLight path="tabs/borderCard/Demo1">
      <template #tip>
        <!--样式 - 边框背景-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsBorderCard')">
          <div>演示 <ApiLink name="tabs" /> 的带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/borderCard/Demo2">
      <template #tip>
        <!--带间距-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsBorderCardD21')">
          <div>演示 <ApiLink name="tabs" /> 的带间距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
