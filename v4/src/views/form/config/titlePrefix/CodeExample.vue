<template>
  <div>
    <CodeLight path="form/config/titlePrefix/Demo1">
      <template #tip>
        <!--标题前缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigTitlePrefix')">
          <div>通过 <ApiLink name="form" prop="title-prefix" /> 设置标题后缀提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
