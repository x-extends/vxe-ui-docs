<template>
  <div>
    <CodeLight path="switch/label/Demo1">
      <template #tip>
        <!--自定义显示值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.switchLabel')">
          <div>通过 <ApiLink name="switch" prop="open-label" /> 和 <ApiLink name="switch" prop="close-label" /> 自定义打开和关闭状态显示的文字</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
