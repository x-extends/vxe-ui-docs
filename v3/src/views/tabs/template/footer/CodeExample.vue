<template>
  <div>
    <CodeLight path="tabs/template/footer/Demo1">
      <template #tip>
        <!--自定义面板底部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsTemplateFooter')">
          <div>通过自定义插槽实现面板底部模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/footer/Demo2">
      <template #tip>
        <!--卡片风格的页签-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsTemplateFooterD21')">
          <div>演示 <ApiLink name="tabs" /> 的卡片风格的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/footer/Demo3">
      <template #tip>
        <!--卡片风格-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsTemplateFooterD31')">
          <div>带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/footer/Demo4">
      <template #tip>
        <!--圆角边框背景-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsTemplateFooterD41')">
          <div>带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
