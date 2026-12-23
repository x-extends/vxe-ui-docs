<template>
  <div>
    <CodeLight path="form/basics/collapse/buttonIcon/Demo1">
      <template #tip>
        <!--自定义按钮图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsCollapseButtonIcon')">
          <div>通过 <ApiLink name="form" prop="collapse-config" />.<ApiLink name="form" prop="foldIcon" /> 和 <ApiLink name="form" prop="collapse-config" />.<ApiLink name="form" prop="unfoldIcon" /> 可以自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
