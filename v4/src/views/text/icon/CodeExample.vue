<template>
  <div>
    <CodeLight path="text/icon/Demo1">
      <template #tip>
        <!--前缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textIcon')">
          <div>参数 <ApiLink name="text" prop="icon" /> 是 <ApiLink name="text" prop="prefix-icon" /> 的简写</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
