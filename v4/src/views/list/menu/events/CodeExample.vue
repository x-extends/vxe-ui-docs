<template>
  <div>
    <CodeLight path="list/menu/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listMenuEvents')">
          <div>右键点击行会触发 <ApiLink name="list" prop="row-menu" /> 事件，示例中弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
