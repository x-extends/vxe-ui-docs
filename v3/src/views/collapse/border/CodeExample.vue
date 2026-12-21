<template>
  <div>
    <CodeLight path="collapse/border/Demo1">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.collapseBorder')">
          <div>通过 <ApiLink name="collapse" prop="border" /> 显示边框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
