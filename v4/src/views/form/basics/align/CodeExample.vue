<template>
  <div>
    <CodeLight path="form/basics/align/Demo1">
      <template #tip>
        <!--内容对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsAlign')">
          <div>通过 <ApiLink name="form" prop="align" /> 设置内容对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/align/Demo2">
      <template #tip>
        <!--内容居中对齐-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsAlignD21')">
          <div>通过 <ApiLink name="form" prop="align" /> 设置对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/align/Demo3">
      <template #tip>
        <!--内容右对齐-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsAlignD31')">
          <div>通过 <ApiLink name="form" prop="align" /> 设置对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
