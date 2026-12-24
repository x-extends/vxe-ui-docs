<template>
  <div>
    <CodeLight path="select/config/emptyValue/Demo1">
      <template #tip>
        <!--空值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigEmptyValue')">
          <div>默认是 null，当需要特定值时，可以通过 <ApiLink name="select" prop="empty-value" /> 来设置空值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
