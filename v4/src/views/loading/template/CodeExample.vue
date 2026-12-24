<template>
  <div>
    <CodeLight path="loading/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.loadingTemplate')">
          <div>通过 icon 插槽自定义加载图标，通过 text 插槽自定义提示文字</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="loading/template/Demo2">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.loadingTemplateD21')">
          <div>通过 default 插槽完全自定义加载内容，示例中显示为图片和提示文字</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
