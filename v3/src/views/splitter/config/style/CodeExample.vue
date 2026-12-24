<template>
  <div>
    <CodeLight path="splitter/config/style/Demo1">
      <template #tip>
        <!--修改样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.splitterConfigStyle')">
          <div>通过 <ApiLink name="splitter" prop="bar-config" />.<ApiLink name="splitter" prop="width" /> 和 <ApiLink name="splitter" prop="bar-config" />.<ApiLink name="splitter" prop="height" /> 修改样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="splitter/config/style/Demo2">
      <template #tip>
        <!--修改样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.splitterConfigStyleD21')">
          <div>通过 css 变量修改样式，子孙面板的样式会默认继承</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
