<template>
  <div>
    <CodeLight path="number-input/number/template/Demo1">
      <template #tip>
        <!--自定义模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputNumberTemplate')">
          <div>通过自定义插槽实现前缀图标，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/number/template/Demo2">
      <template #tip>
        <!--自定义后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputNumberTemplateD21')">
          <div>通过自定义插槽实现后缀图标，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
