<template>
  <div>
    <CodeLight path="form/config/align/Demo1">
      <template #tip>
        <!--内容对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigAlign')">
          <div>通过 <ApiLink name="form" prop="align" /> 设置内容对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/align/Demo2">
      <template #tip>
        <!--内容居中对齐-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigAlignD21')">
          <div>演示 <ApiLink name="form" /> 的内容居中对齐</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/align/Demo3">
      <template #tip>
        <!--内容右对齐-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigAlignD31')">
          <div>演示 <ApiLink name="form" /> 的内容右对齐</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
