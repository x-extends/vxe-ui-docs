<template>
  <div>
    <CodeLight path="checkbox/options/Demo1">
      <template #tip>
        <!--配置式选项-->
        <vxe-tip status="primary" :title="$t('app.compMenu.checkboxOptions')">
          <div>通过 <ApiLink name="checkbox-group" prop="options" /> 配置选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
