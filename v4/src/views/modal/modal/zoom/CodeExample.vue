<template>
  <div>
    <CodeLight path="modal/modal/zoom/Demo1">
      <template #tip>
        <!--最大化与最小化-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalZoom')">
          <div>通过 <ApiLink name="modal" prop="show-maximize" /> 和 <ApiLink name="modal" prop="show-minimize" /> 开启窗口最大化与最小化功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/zoom/Demo2">
      <template #tip>
        <!--叠加多窗口-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalModalZoomD21')">
          <div>演示 <ApiLink name="modal" /> 的叠加多窗口</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
