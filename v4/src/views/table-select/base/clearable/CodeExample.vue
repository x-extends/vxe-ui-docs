<template>
  <div>
    <CodeLight path="table-select/base/clearable/Demo1">
      <template #tip>
        <!--可清除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectBaseClearable')">
          <div>通过 <ApiLink name="table-select" prop="clearable" /> 开启可清除状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
