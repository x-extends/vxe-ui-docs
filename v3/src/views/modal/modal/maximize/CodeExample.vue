<template>
  <div>
    <CodeLight path="modal/modal/maximize/Demo1">
      <template #tip>
        <!--窗口最大化-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalMaximize')">
          <div>通过 <ApiLink name="modal" prop="show-maximize" /> 开启窗口最大化</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | MouseLeft | 鼠标左键双击窗口头部可以在全屏与还原直接切换 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/maximize/Demo2">
      <template #tip>
        <!--叠加多窗口-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalModalMaximizeD21')">
          <div>演示 <ApiLink name="modal" /> 的叠加多窗口</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
