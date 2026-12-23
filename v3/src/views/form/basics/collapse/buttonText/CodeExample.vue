<template>
  <div>
    <CodeLight path="form/basics/collapse/buttonText/Demo1">
      <template #tip>
        <!--自定义按钮文字-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsCollapseButtonText')">
          <div>通过 <ApiLink name="form" prop="collapse-config" />.<ApiLink name="form" prop="foldButtonText" /> 和 <ApiLink name="form" prop="collapse-config" />.<ApiLink name="form" prop="unfoldButtonText" /> 可以自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
