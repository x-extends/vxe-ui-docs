<template>
  <div>
    <CodeLight path="empty/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.emptyStatus')">
          <div>通过 <ApiLink name="empty" prop="status" /> 设置状态颜色，示例中演示了默认、primary、success、info、warning、error 六种状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
