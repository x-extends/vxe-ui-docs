<template>
  <div>
    <CodeLight path="tabs/template/titleSuffix/Demo1">
      <template #tip>
        <!--自定义标题后缀-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsTemplateTitleSuffix')">
          <div>通过自定义插槽实现标题后缀模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/titleSuffix/Demo2">
      <template #tip>
        <!--卡片风格的页签-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsTemplateTitleSuffixD21')">
          <div>演示 <ApiLink name="tabs" /> 的卡片风格的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/titleSuffix/Demo3">
      <template #tip>
        <!--卡片风格-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsTemplateTitleSuffixD31')">
          <div>带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/titleSuffix/Demo4">
      <template #tip>
        <!--圆角边框背景-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsTemplateTitleSuffixD41')">
          <div>带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
