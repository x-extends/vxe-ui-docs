<template>
  <div>
    <CodeLight path="checkbox/indeterminate/Demo1">
      <template #tip>
        <!--半选状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.checkboxIndeterminate')">
          <div>通过 <ApiLink name="checkbox" prop="indeterminate" /> 设置半选状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
