<template>
  <div>
    <CodeLight path="loading/status/Demo1">
      <template #tip>
        <!--状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.loadingStatus')">
          <div>通过 <ApiLink name="loading" prop="status" /> 设置状态颜色，示例中演示了默认、primary、success、info、warning、error 六种状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
