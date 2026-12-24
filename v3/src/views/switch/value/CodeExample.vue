<template>
  <div>
    <CodeLight path="switch/value/Demo1">
      <template #tip>
        <!--自定义实际值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.switchValue')">
          <div>通过 <ApiLink name="switch" prop="open-value" /> 和 <ApiLink name="switch" prop="close-value" /> 自定义打开和关闭状态对应的值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
