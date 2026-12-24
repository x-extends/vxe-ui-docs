<template>
  <div>
    <CodeLight path="select/config/popupWH/Demo1">
      <template #tip>
        <!--自定义宽高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigPopupWH')">
          <div>通过指定 <ApiLink name="select" prop="popup-config" /> 自定义容器宽高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
