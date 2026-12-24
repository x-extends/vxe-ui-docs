<template>
  <div>
    <CodeLight path="pulldown/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownDisabled')">
          <div>通过 <ApiLink name="pulldown" prop="disabled" /> 设置是否禁用，禁用后点击容器不会展开下拉面板，示例中左侧未禁用可正常展开，右侧已禁用无法展开</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
