<template>
  <div>
    <CodeLight path="card/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cardBase')">
          <div>演示 <ApiLink name="card" /> 的基础用法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
