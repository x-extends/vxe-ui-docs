<template>
  <div>
    <CodeLight path="input/floatContent/Demo1">
      <template #tip>
        <!--显示浮动标签-->
        <vxe-tip status="primary" :title="$t('app.compMenu.inputFloatContent')">
          <div>通过 <ApiLink name="input" prop="float-content" /> 设置上方浮动标签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
