<template>
  <div>
    <CodeLight path="form-design/base/styleSetting/Demo1">
      <template #tip>
        <!--显示样式配置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formDesignBasicsStyleSetting')">
          <div>通过 <ApiLink name="form-design" prop="show-style-setting" /> 来启用样式设置面板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
