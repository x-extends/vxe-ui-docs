<template>
  <div>
    <CodeLight path="context-menu/global/contextMenu/Demo1" preview-path="/resource/docsImg/context_menu_global_open.gif">
      <template #tip>
        <!--右键菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.contextMenuGlobalContextMenu')">
          <div>演示 <ApiLink name="context-menu" /> 的全局调用</div>
        </vxe-tip>
        <!--调用方式-->
        <vxe-tip status="success" :title="$t('app.compTips.contextMenuGlobalContextMenuD12')">
          <div>打开右键菜单：VxeUI.contextMenu.open({ options })</div>
          <div>事件触发右键菜单：VxeUI.contextMenu.openByEvent(event, { options })</div>
          <div>关闭右键菜单：VxeUI.contextMenu.close()</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
