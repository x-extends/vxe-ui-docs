<template>
  <div>
    <CodeLight path="number-input/amount/controls/Demo1">
      <template #tip>
        <!--控制按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputAmountControls')">
          <div>操作按钮，可以通过 <ApiLink name="number-input" prop="control-config" />.<ApiLink name="number-input" prop="showButton" /> 关闭，保留鼠标滚轮</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/amount/controls/Demo2">
      <template #tip>
        <!--鼠标滚轮操作-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputAmountControlsD21')">
          <div>鼠标滚轮操作，可以通过 <ApiLink name="number-input" prop="control-config" />.<ApiLink name="number-input" prop="isWheel" /> 关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/amount/controls/Demo3">
      <template #tip>
        <!--全部关闭-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputAmountControlsD31')">
          <div>全部关闭，可以通过 <ApiLink name="number-input" prop="control-config" />.<ApiLink name="number-input" prop="enabled" /> 关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
