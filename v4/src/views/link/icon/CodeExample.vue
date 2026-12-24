<template>
  <div>
    <CodeLight path="link/icon/Demo1">
      <template #tip>
        <!--图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.linkIcon')">
          <div>通过 <ApiLink name="link" prop="icon" /> 自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
