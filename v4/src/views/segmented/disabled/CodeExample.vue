<template>
  <div>
    <CodeLight path="segmented/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.segmentedDisabled')">
          <div>通过 <ApiLink name="segmented" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
