<template>
  <div>
    <CodeLight path="form/basics/customLayout/Demo1">
      <template #tip>
        <!--自定义布局-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsCustomLayout')">
          <div>默认是配置式布局，当需要试用灵活的自定义布局时，可以通过设置 <ApiLink name="form" prop="custom-layout" /> 启用，启用后可以使用任意元素组合布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
