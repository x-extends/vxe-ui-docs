<template>
  <div>
    <CodeLight path="list/current/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listCurrentEvents')">
          <div>切换当前行时会触发 <ApiLink name="list" prop="current-change" /> 事件，示例中切换后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
