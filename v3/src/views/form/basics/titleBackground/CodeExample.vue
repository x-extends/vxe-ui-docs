<template>
  <div>
    <CodeLight path="form/basics/titleBackground/Demo1">
      <template #tip>
        <!--标题背景-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsTitleBackground')">
          <div>通过 <ApiLink name="form" prop="border" /> 和 <ApiLink name="form" prop="title-background" /> 实现带背景的表格样式</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.formBasicsTitleBackgroundD12')">
          <div>标题背景只对 <ApiLink name="form" prop="border" /> 开启后有效</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/titleBackground/Demo2">
      <template #tip>
        <!--垂直布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsTitleBackgroundD21')">
          <div>通过 <ApiLink name="form" prop="title-background" /> 设置标题背景色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
