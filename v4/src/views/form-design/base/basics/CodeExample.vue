<template>
  <div>
    <CodeLight path="form-design/base/basics/Demo1">
      <template #tip>
        <!--内置控件配置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formDesignBasicsBase')">
          <div>通过 <ApiLink name="form-design" prop="widgets" /> 配置内置控件，拖拽设计表单，点击按钮获取表单 JSON 数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
