<template>
  <div>
    <CodeLight path="button/align/Demo1">
      <template #tip>
        <!--对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonAlign')">
          <div>纵向按钮组中按钮会拉伸至同宽，通过 <ApiLink name="button-group" prop="align" /> 参数控制按钮内容的对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/align/Demo2">
      <template #tip>
        <!--按钮的对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonAlignD21')">
          <div>通过 <ApiLink name="button" prop="align" /> 设置按钮自身的对齐方式，配合固定宽度展示效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
