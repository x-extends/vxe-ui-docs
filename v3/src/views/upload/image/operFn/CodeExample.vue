<template>
  <div>
    <CodeLight path="upload/image/operFn/Demo1">
      <template #tip>
        <!--手动操作方法-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageOperFn')">
          <div>演示 <ApiLink name="upload" /> 的手动操作方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
