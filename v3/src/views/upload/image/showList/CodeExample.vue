<template>
  <div>
    <CodeLight path="upload/image/showList/Demo1">
      <template #tip>
        <!--显示列表-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageShowList')">
          <div>通过 <ApiLink name="upload" prop="show-list" /> 设置是否显示列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
