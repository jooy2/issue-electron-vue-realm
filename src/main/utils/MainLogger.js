import log from 'electron-log/main'

export default class MainLogger {
  static initialize() {
    log.initialize({
      includeFutureSession: false,
      preload: true
    })

    log.transports.file.level = 'silly'
    log.transports.file.format = '[{y}{m}{d} {h}:{i}:{s}.{ms}|{level}]{text}'
    log.transports.console.format = '{h}:{i}:{s}.{ms} {text}'
    log.transports.console.level = 'silly'
  }

  static log(message) {
    log.silly(message)
  }
}
