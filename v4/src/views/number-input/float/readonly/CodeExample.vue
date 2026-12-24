<template>
  <div>
    <CodeLight path="number-input/float/readonly/Demo1">
      <template #tip>
        <!--只读模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputFloatReadonly')">
          <div>通过 <ApiLink name="number-input" prop="readonly" /> 设置查看模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/float/readonly/Demo2">
      <template #tip>
        <!--编辑模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputFloatReadonlyD21')">
          <div>通过 <ApiLink name="number-input" prop="editable" /> 设置禁止输入，但是依然可以通过点击控制按钮调整数值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
