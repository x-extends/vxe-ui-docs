<template>
  <div>
    <CodeLight path="list/checkbox/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listCheckboxEvents')">
          <div>勾选行会触发 <ApiLink name="list" prop="checkbox-change" /> 事件，全选或取消全选会触发 <ApiLink name="list" prop="checkbox-all" /> 事件，示例中触发后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
