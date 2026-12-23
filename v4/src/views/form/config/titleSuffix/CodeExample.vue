<template>
  <div>
    <CodeLight path="form/config/titleSuffix/Demo1">
      <template #tip>
        <!--标题后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigTitleSuffix')">
          <div>通过  <ApiLink name="form" prop="title-suffix" /> 设置标题后缀提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
