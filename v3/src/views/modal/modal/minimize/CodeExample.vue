<template>
  <div>
    <CodeLight path="modal/modal/minimize/Demo1">
      <template #tip>
        <!--窗口最小化-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalMinimize')">
          <div>通过 <ApiLink name="modal" prop="show-minimize" /> 开启窗口最小化功能</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.modalModalMinimizeD12')">
          <div>默认最大支持 10 个窗口最小化，可以 <ApiLink name="modal" prop="zoom-config" />.<ApiLink name="modal" prop="minimizeMaxSize" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/minimize/Demo2" preview-path="/resource/docsImg/modal_modal_minimize.gif">
      <template #tip>
        <!--叠加多窗口-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalModalMinimizeD21')">
          <div>演示 <ApiLink name="modal" /> 的叠加多窗口</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
