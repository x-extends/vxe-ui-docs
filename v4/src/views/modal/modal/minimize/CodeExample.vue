<template>
  <div>
    <CodeLight path="modal/modal/minimize/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="窗口最小化">
          <div>通过 <ApiLink name="modal" prop="show-minimize" /> 开启窗口最小化功能</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>默认最大支持 10 个窗口最小化，可以 <ApiLink name="modal" prop="zoom-config" />.<ApiLink name="modal" prop="minimizeMaxSize" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/minimize/Demo2" preview-path="/resource/docsImg/modal_modal_minimize.gif">
      <template #tip>
        <vxe-tip status="primary" title="叠加多窗口">
          <div>演示 <ApiLink name="modal" /> 的叠加多窗口</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
