<template>
  <div>
    <CodeLight path="upload/image/multiple/Demo1">
      <template #tip>
        <!--多选模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageMultiple')">
          <div>通过 <ApiLink name="upload" prop="multiple" /> 开启多选模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
