<template>
  <div>
    <CodeLight path="space/align/Demo1">
      <template #tip>
        <!--对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.spaceAlign')">
          <div>通过 <ApiLink name="space" prop="align" /> 设置对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="space/align/Demo2">
      <template #tip>
        <!--垂直布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.spaceAlignD21')">
          <div>通过 <ApiLink name="space" prop="align" /> 设置对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
