<template>
  <div>
    <CodeLight path="list/radio/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listRadioEvents')">
          <div>切换单选框时会触发 <ApiLink name="list" prop="radio-change" /> 事件，示例中切换后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
