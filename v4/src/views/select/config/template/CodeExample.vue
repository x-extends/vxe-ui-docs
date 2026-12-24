<template>
  <div>
    <CodeLight path="select/config/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigTemplate')">
          <div>通过自定义插槽实现内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/config/template/Demo2">
      <template #tip>
        <!--自定义顶部和底部-->
        <vxe-tip status="primary" :title="$t('app.compTips.selectConfigTemplateD21')">
          <div>通过自定义插槽实现顶部和底部，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
