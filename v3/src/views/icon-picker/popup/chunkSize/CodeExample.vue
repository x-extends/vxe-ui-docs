<template>
  <div>
    <CodeLight path="icon-picker/popup/chunkSize/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="每行显示数量">
          <div>通过 <ApiLink name="icon-picker" prop="popup-config" />.<ApiLink name="icon-picker" prop="chunkSize" /> 来设置每行显示数量</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="icon-picker/popup/chunkSize/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="图标宽度">
          <div>通过 <ApiLink name="icon-picker" prop="popup-config" />.<ApiLink name="icon-picker" prop="chunkWidth" /> 图标宽度来显示数量</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
