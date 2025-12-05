import log from 'electron-log/renderer'
import { ipcRenderer } from 'electron'

export default class Logger {
  static initialize() {
    try {
      log.transports.console.level = 'silly'
      log.transports.console.format = '{h}:{i}:{s}.{ms} {text}'
    } catch {
      //
    }
  }

  static log(message) {
    ipcRenderer.send('onWriteLog', message)
  }
}
