<template>
  <div>
    <CodeLight path="password-input/template/Demo1">
      <template #tip>
        <!--自定义模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.passwordInputTemplate')">
          <div>通过 prefix 插槽自定义前缀内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="password-input/template/Demo2">
      <template #tip>
        <!--自定义后缀插槽-->
        <vxe-tip status="primary" :title="$t('app.compTips.passwordInputTemplateD21')">
          <div>通过 suffix 插槽自定义后缀内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
