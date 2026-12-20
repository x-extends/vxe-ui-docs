<template>
  <div>
    <CodeLight path="alert/icon/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示图标">
          <div>通过 <ApiLink name="alert" prop="show-icon" /> 配合 status 显示对应状态的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="alert/icon/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义图标">
          <div>通过 <ApiLink name="alert" prop="icon" /> 自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
