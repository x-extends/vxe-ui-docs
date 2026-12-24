<template>
  <div>
    <CodeLight path="tooltip/enterable/Demo1">
      <template #tip>
        <!--可操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tooltipEnterable')">
          <div>通过 <ApiLink name="tooltip" prop="tooltip" /> 设置鼠标可操作内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
