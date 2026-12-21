<template>
  <div>
    <CodeLight path="checkbox/value/Demo1">
      <template #tip>
        <!--自定义值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.checkboxValue')">
          <div>通过 <ApiLink name="checkbox" prop="checked-value" /> 自定义选中值和 <ApiLink name="checkbox" prop="unchecked-value" /> 未选择的值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
