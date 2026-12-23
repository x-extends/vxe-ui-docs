<template>
  <div>
    <CodeLight path="form/basics/itemRender/disabled/Demo1">
      <template #tip>
        <!--禁用模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsItemRenderDisabled')">
          <div>通过 <ApiLink name="form" prop="disabled" /> 参数设置表单只读，所有被支持的控件会默认继承该属性</div>
        </vxe-tip>
        <!--禁用模式-->
        <vxe-tip status="success" :title="$t('app.compTips.formBasicsItemRenderDisabledD12')">
          <div>在禁用模式中，校验功能是有效的</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
