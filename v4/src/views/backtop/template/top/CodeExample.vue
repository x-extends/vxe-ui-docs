<template>
  <div>
    <CodeLight path="backtop/template/top/Demo1">
      <template #tip>
        <!--自定义顶部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.backtopTemplateTop')">
          <div>通过 top 插槽在按钮上方添加自定义内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="backtop/template/top/Demo2">
      <template #tip>
        <!--不渲染顶部插槽-->
        <vxe-tip status="primary" :title="$t('app.compTips.backtopTemplateTopD21')">
          <div>通过 <ApiLink name="backtop" prop="show-top" /> 控制顶部插槽是否渲染，默认为 true，示例中第二个按钮设置为 false 不渲染顶部插槽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
