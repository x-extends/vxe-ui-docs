<template>
  <div>
    <CodeLight path="link/underline/Demo1">
      <template #tip>
        <!--下划线-->
        <vxe-tip status="primary" :title="$t('app.compMenu.linkUnderline')">
          <div>通过 <ApiLink name="link" prop="underline" /> 设置是否显示下划线</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
