<template>
  <div>
    <CodeLight path="upload/file/manualSubmit/Demo1" preview-path="/resource/docsImg/upload_file_manual_submit.gif">
      <template #tip>
        <!--手动上传-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadFileManualSubmit')">
          <div>当需要手动批量提交上传时，可以通过 <ApiLink name="upload" prop="aotu-submit" />=false 关闭自动提交，然后手动调用 <ApiLink name="upload" prop="submit" />() 方法提交</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/file/manualSubmit/Demo2" preview-path="/resource/docsImg/upload_file_manual_submit_button.gif">
      <template #tip>
        <!--上传按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.uploadFileManualSubmitD21')">
          <div>还可以通过 <ApiLink name="upload" prop="show-submit-button" /> 显示上传按钮，单个提交或者手动提交单个。如果上传失败也可以通过 <ApiLink name="upload" prop="show-error-status" /> 显示重新上传按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
