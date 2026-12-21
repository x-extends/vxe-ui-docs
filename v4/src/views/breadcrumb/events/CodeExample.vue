<template>
  <div>
    <CodeLight path="breadcrumb/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.breadcrumbEvents')">
          <div>点击条目会触发 <ApiLink name="breadcrumb" prop="click" /> 事件，示例中点击后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
