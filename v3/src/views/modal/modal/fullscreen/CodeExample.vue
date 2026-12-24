<template>
  <div>
    <CodeLight path="modal/modal/fullscreen/Demo1">
      <template #tip>
        <!--全屏展示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalFullscreen')">
          <div>通过 <ApiLink name="modal" prop="fullscreen" /> 开启窗口打开时默认全屏展示</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.modalModalFullscreenD12')">
          <div>需要注意默认行为只会触发一次，如果需要记住上一次位置，可以配合 <ApiLink name="modal" prop="remember" /> 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/fullscreen/Demo2">
      <template #tip>
        <!--全局调用-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalModalFullscreenD21')">
          <div>使用 JSX 方式全局调用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
