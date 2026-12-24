<template>
  <div>
    <CodeLight path="select/base/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectBaseTemplate')">
          <div>自定义选项样式/自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/base/template/Demo2">
      <template #tip>
        <!--自定义顶部和底部-->
        <vxe-tip status="primary" :title="$t('app.compTips.selectBaseTemplateD21')">
          <div>通过自定义插槽实现顶部和底部，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
