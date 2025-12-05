import { app, ipcMain, systemPreferences } from 'electron'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import Constants from './utils/Constants'
import { createErrorWindow, createMainWindow } from './MainRunner'
import MainLogger from './utils/MainLogger'

let errorWindow

const windows = []

if (!app.requestSingleInstanceLock()) {
  app.quit()
}

app.on('ready', () => {
  if (!Constants.IS_DEV_ENV) {
    global.__static = join(dirname(fileURLToPath(import.meta.url)), '/static').replace(
      /\\/g,
      '\\\\'
    )
  }

  MainLogger.initialize()

  if (Constants.IS_MAC) {
    systemPreferences.setUserDefault('NSDisabledDictationMenuItem', 'boolean', true)
    systemPreferences.setUserDefault('NSDisabledCharacterPaletteMenuItem', 'boolean', true)
  }

  windows.push(createMainWindow())
})

app.on('activate', () => {
  if (windows.length < 1) {
    windows.push(createMainWindow())
  }
})

app.on('window-all-closed', () => {
  windows.length = 0
  errorWindow = null

  app.quit()
})

app.on('render-process-gone', (ev, webContents, details) => {
  errorWindow = createErrorWindow(errorWindow, details)
})

process.on('uncaughtException', () => {
  errorWindow = createErrorWindow(errorWindow)
})

ipcMain.on('onOpenNewWindow', () => {
  windows.push(createMainWindow(true))
})

ipcMain.handle('onGetDatabasePath', () => {
  return join(app.getPath('userData'), 'data.realm')
})

ipcMain.on('onWriteLog', (event, message) => {
  MainLogger.log(message)
})
