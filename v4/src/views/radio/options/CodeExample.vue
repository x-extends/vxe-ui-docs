<template>
  <div>
    <CodeLight path="radio/options/Demo1">
      <template #tip>
        <!--配置式选项-->
        <vxe-tip status="primary" :title="$t('app.compMenu.radioOptions')">
          <div>通过 <ApiLink name="radio-group" prop="options" /> 配置选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
