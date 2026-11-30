import { apiUrl, badResponse, objToQuery } from "./api";

export default {
  getItems(table, params) {
    return fetch(apiUrl + '/get/' + table + '?t=' + new Date().getTime() + '&' + objToQuery(params), {
      method: 'GET'
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
  getItem(table, id, params) {
    return fetch(apiUrl + '/get/' + table + '/' + id + '?t=' + new Date().getTime() + '&' + objToQuery(params), {
      method: 'GET'
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
  update(table, id, data) {
    return fetch(apiUrl + '/update/' + table + '/' + id + '?t=' + new Date().getTime(), {
      method: 'POST',
      headers: {
      'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
  create(table, data) {
    return fetch(apiUrl + '/create/' + table + '?t=' + new Date().getTime(), {
      method: 'POST',
      headers: {
      'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
  delete(table, id) {
    return fetch(apiUrl + '/delete/' + table + '/' + id + '?t=' + new Date().getTime(), {
      method: 'POST',
      headers: {
      'Content-Type': 'application/json',
      }
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
  getConfig() {
    return fetch(apiUrl + '/get-config?t=' + new Date().getTime(), {
      method: 'GET'
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
  autocomplete(table, q, params) {
    return fetch(apiUrl + '/autocomplete/' + table + '/' + q + '?t=' + new Date().getTime() + ((params) ? '&' + objToQuery(params) : ''), {
      method: 'GET'
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
  getLog(table_name, id_record, params) {
    return fetch(apiUrl + '/get-log/' + table_name + '/' + id_record + '?t=' + new Date().getTime() + '&' + objToQuery(params), {
      method: 'GET'
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
  moveUpItem(id, id_tag) {
    return fetch(apiUrl + '/move-up/' + id_tag + '/' + id + '?t=' + new Date().getTime(), {
      method: 'GET'
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
  moveDownItem(id, id_tag) {
    return fetch(apiUrl + '/move-down/' + id_tag + '/' + id + '?t=' + new Date().getTime(), {
      method: 'GET'
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
  getContentRepertoire(id_content) {
    return fetch(apiUrl + '/get/content-repertoire/' + id_content + '?t=' + new Date().getTime(), {
      method: 'GET'
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
  getRepertoire(id_content) {
    return fetch(apiUrl + '/get/repertoire/' + id_content + '?t=' + new Date().getTime(), {
      method: 'GET'
    })
    .then(response => response.json())
    .catch(() => badResponse());
  },
}