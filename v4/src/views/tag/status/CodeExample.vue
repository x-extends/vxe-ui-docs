<template>
  <div>
    <CodeLight path="tag/status/Demo1">
      <template #tip>
        <!--状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tagStatus')">
          <div>演示 <ApiLink name="tag" /> 的状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
