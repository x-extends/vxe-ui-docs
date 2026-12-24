<template>
  <div>
    <CodeLight path="number-input/float/controls/Demo1">
      <template #tip>
        <!--控制按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputFloatControls')">
          <div>右侧箭头以及鼠标滚轮，可以通过 <ApiLink name="number-input" prop="control-config" />.<ApiLink name="number-input" prop="enabled" /> 关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
