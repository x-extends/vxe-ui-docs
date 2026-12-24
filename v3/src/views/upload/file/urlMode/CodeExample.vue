<template>
  <div>
    <CodeLight path="upload/file/urlMode/Demo1">
      <template #tip>
        <!--URL 模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadFileUrlMode')">
          <div>默认情况下绑定的值是对象数组，可以通过设置 <ApiLink name="upload" prop="url-mode" /> 设置 URL 模式</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.uploadFileUrlModeD12')">
          <div>URL 模式的 name 是以路径末端或者参数形式读取的，可以通过参数参数 <ApiLink name="upload" prop="url-args" /> 设置自动拼接</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/file/urlMode/Demo2">
      <template #tip>
        <!--多选模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.uploadFileUrlModeD21')">
          <div>通过 <ApiLink name="upload" prop="url-mode" /> 设置地址模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/file/urlMode/Demo3">
      <template #tip>
        <!--唯一值模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.uploadFileUrlModeD31')">
          <div>通过 <ApiLink name="upload" prop="url-mode" /> 设置地址模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
