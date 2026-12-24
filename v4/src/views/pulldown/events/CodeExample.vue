<template>
  <div>
    <CodeLight path="pulldown/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownEvents')">
          <div>点击下拉容器会触发 <ApiLink name="pulldown" prop="click" /> 事件，展开面板触发 <ApiLink name="pulldown" prop="show-panel" /> 事件，关闭面板触发 <ApiLink name="pulldown" prop="hide-panel" /> 事件，示例中触发后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="pulldown/events/Demo2">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compTips.pulldownEventsD21')">
          <div>面板展开与隐藏时触发 <ApiLink name="pulldown" prop="visible-change" /> 事件，点击选项时触发 <ApiLink name="pulldown" prop="option-click" /> 事件，示例中触发后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
