<template>
  <div>
    <CodeLight path="collapse/options/Demo1">
      <template #tip>
        <!--配置式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.collapseOptions')">
          <div>通过 <ApiLink name="collapse" prop="options" /> 设置选项配置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
