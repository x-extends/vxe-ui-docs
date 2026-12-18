<template>
  <div>
    <CodeLight path="pulldown/popup-config/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="弹出面板配置">
          通过 <ApiLink name="pulldown" prop="popup-config" /> 统一配置弹出面板，支持 <ApiLink name="pulldown" q="trigger" prop="trigger" /> 设置触发方式、<ApiLink name="pulldown" q="placement" prop="placement" /> 设置面板方向、<ApiLink name="pulldown" q="className" prop="className" /> 设置面板样式类，示例中左侧为点击触发并自定义面板边框，右侧为手动触发并配合方法切换面板
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
