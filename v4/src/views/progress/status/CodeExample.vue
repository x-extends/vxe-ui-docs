<template>
  <div>
    <CodeLight path="progress/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.progressStatus')">
          <div>通过 <ApiLink name="progress" prop="status" /> 设置状态颜色，可选 primary、success、info、warning、error</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
