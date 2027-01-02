<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name"></vxe-input>
      </template>
      <template #nickname_edit="{ row }">
        <vxe-input v-model="row.nickname"></vxe-input>
      </template>
      <template #role_edit="{ row }">
        <vxe-input v-model="row.role"></vxe-input>
      </template>
      <template #address_edit="{ row }">
        <vxe-input v-model="row.address"></vxe-input>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

// 模拟后台接口
const fetchApi = (currentPage: number, pageSize: number) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const list = [
        { id: 10001, name: '无线蓝牙耳机', nickname: 'SKU-10001', role: '数码', sex: '线上', age: 28, address: '广东深圳' },
        { id: 10002, name: '机械键盘', nickname: 'SKU-10002', role: '服饰', sex: '线下', age: 22, address: '广东广州' },
        { id: 10003, name: '4K 显示器', nickname: 'SKU-10003', role: '食品', sex: '线上', age: 32, address: '上海' },
        { id: 10004, name: '智能手表', nickname: 'SKU-10004', role: '家居', sex: '线下', age: 23, address: '广东深圳' },
        { id: 10005, name: '便携音箱', nickname: 'SKU-10005', role: '数码', sex: '线下', age: 30, address: '上海' },
        { id: 10006, name: '移动电源', nickname: 'SKU-10006', role: '家居', sex: '线下', age: 21, address: '广东深圳' },
        { id: 10007, name: '车载支架', nickname: 'SKU-10007', role: '服饰', sex: '线上', age: 29, address: '浙江杭州' },
        { id: 10008, name: '智能台灯', nickname: 'SKU-10008', role: '数码', sex: '线上', age: 35, address: '广东深圳' },
        { id: 10009, name: '空气净化器', nickname: 'SKU-10009', role: '数码', sex: '线上', age: 35, address: '广东深圳' },
        { id: 100010, name: '扫地机器人', nickname: 'SKU-100010', role: '数码', sex: '线上', age: 35, address: '广东广州' },
        { id: 100011, name: '电动牙刷', nickname: 'SKU-100011', role: '服饰', sex: '线下', age: 26, address: '浙江杭州' },
        { id: 100012, name: '加湿器', nickname: 'SKU-100012', role: '数码', sex: '线上', age: 34, address: '广东广州' },
        { id: 100013, name: '蓝牙音箱', nickname: 'SKU-100013', role: '服饰', sex: '线下', age: 22, address: '广东深圳' }
      ]
      resolve({
        page: {
          total: list.length
        },
        result: list.slice((currentPage - 1) * pageSize, currentPage * pageSize)
      })
    }, 100)
  })
}

// 模拟后台接口
const delApi = (removeRecords: RowVO[]) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        result: [],
        msg: `delete，${removeRecords.length}条`
      })
    }, 100)
  })
}

// 模拟后台接口
const saveApi = (insertRecords: RowVO[]) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        result: [],
        msg: `success, ${insertRecords.length}条`
      })
    }, 100)
  })
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      keepSource: true,
      height: 500,
      printConfig: {},
      importConfig: {},
      exportConfig: {},
      columnConfig: {
        resizable: true
      },
      pagerConfig: {
        enabled: true,
        pageSize: 15
      },
      editConfig: {
        trigger: 'click',
        mode: 'row',
        showStatus: true
      },
      toolbarConfig: {
        refresh: true,
        refreshOptions: {
          icon: 'mytesticonfont mytest-search',
          iconLoading: 'mytesticonfont mytest-closure roll'
        },
        import: true,
        importOptions: {
          icon: 'mytesticonfont mytest-assets'
        },
        export: true,
        exportOptions: {
          icon: 'mytesticonfont mytest-link'
        },
        print: true,
        printOptions: {
          icon: 'mytesticonfont mytest-ransmission'
        },
        zoom: true,
        zoomOptions: {
          iconIn: 'mytesticonfont mytest-switch',
          iconOut: 'mytesticonfont mytest-closure'
        },
        custom: true,
        customOptions: {
          icon: 'mytesticonfont mytest-Telephone'
        }
      },
      proxyConfig: {
        response: {
          result: 'result',
          total: 'page.total'
        },
        ajax: {
          // 接收 Promise
          query: ({ page }) => {
            return fetchApi(page.currentPage, page.pageSize)
          },
          // body 对象： { removeRecords }
          delete: ({ body }) => {
            return delApi(body.removeRecords)
          },
          // body 对象： { insertRecords, updateRecords, removeRecords, pendingRecords }
          save: ({ body }) => {
            return saveApi(body.insertRecords)
          }
        }
      },
      columns: [
        { type: 'checkbox', width: 50 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '商品名称', editRender: { autofocus: '.vxe-input--inner' }, slots: { edit: 'name_edit' } },
        { field: 'nickname', title: '商品编码', editRender: {}, slots: { edit: 'nickname_edit' } },
        { field: 'role', title: '商品分类', editRender: {}, slots: { edit: 'role_edit' } },
        { field: 'address', title: '发货地', showOverflow: true, editRender: {}, slots: { edit: 'address_edit' } }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
