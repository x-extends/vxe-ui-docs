<template>
  <div>
    <CodeLight path="form/config/titleAlign/Demo1">
      <template #tip>
        <!--标题对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigTitleAlign')">
          <div>通过 <ApiLink name="form" prop="title-align" /> 设置标题对齐方式，标题对齐方式需要设置标题宽度后生效</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/titleAlign/Demo2">
      <template #tip>
        <!--标题居中对齐-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigTitleAlignD21')">
          <div>演示 <ApiLink name="form" /> 的标题居中对齐</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/titleAlign/Demo3">
      <template #tip>
        <!--标题右对齐-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigTitleAlignD31')">
          <div>演示 <ApiLink name="form" /> 的标题右对齐</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
