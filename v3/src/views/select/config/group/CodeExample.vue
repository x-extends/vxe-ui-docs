<template>
  <div>
    <CodeLight path="select/config/group/Demo1">
      <template #tip>
        <!--分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigGroup')">
          <div>演示 <ApiLink name="select" /> 的分组</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
