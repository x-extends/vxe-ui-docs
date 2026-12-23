<template>
  <div>
    <CodeLight path="form/basics/itemRender/readonly/Demo1">
      <template #tip>
        <!--只读模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsItemRenderReadonly')">
          <div>通过 <ApiLink name="form" prop="readonly" /> 参数设置表单只读，所有被支持的控件会默认继承该属性</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.formBasicsItemRenderReadonlyD12')">
          <div>在只读模式中，校验功能是无效的</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
