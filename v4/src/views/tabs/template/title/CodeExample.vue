<template>
  <div>
    <CodeLight path="tabs/template/title/Demo1">
      <template #tip>
        <!--自定义标题-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsTemplateTitle')">
          <div>通过自定义插槽实现标题模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/title/Demo2">
      <template #tip>
        <!--卡片风格的页签-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsTemplateTitleD21')">
          <div>通过 <ApiLink name="tabs" prop="title" /> 设置标题</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/title/Demo3">
      <template #tip>
        <!--卡片风格-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsTemplateTitleD31')">
          <div>带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/title/Demo4">
      <template #tip>
        <!--圆角边框背景-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsTemplateTitleD41')">
          <div>带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
