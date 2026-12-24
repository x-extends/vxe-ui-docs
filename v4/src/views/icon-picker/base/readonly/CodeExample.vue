<template>
  <div>
    <CodeLight path="icon-picker/base/readonly/Demo1">
      <template #tip>
        <!--只读-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconPickerBaseReadonly')">
          <div>通过 <ApiLink name="icon-picker" prop="readonly" /> 开启只读状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
