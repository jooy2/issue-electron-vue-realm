import { app, BrowserWindow, nativeTheme } from 'electron'
import Constants from './utils/Constants'
import { join } from 'path'

const getAppIcon = () => {
  // eslint-disable-next-line no-undef
  return join(__static, Constants.APP_ICON)
}

export const createMainWindow = async () => {
  const mainWindow = new BrowserWindow({
    title: Constants.APP_NAME,
    icon: getAppIcon(),
    show: false,
    width: 1000,
    height: 550,
    useContentSize: true,
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#2D2D2D' : '#D9DDE2',
    webPreferences: Constants.DEFAULT_WEB_PREFERENCES
  })

  mainWindow.setMenu(null)

  mainWindow.on('close', (event) => {
    event.preventDefault()

    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.destroy()
    }
  })

  mainWindow.webContents.on('did-frame-finish-load', () => {
    if (Constants.IS_DEV_ENV) {
      mainWindow.webContents.openDevTools()
    }
  })

  mainWindow.once('ready-to-show', () => {
    mainWindow.setAlwaysOnTop(true)
    mainWindow.show()
    mainWindow.focus()
    mainWindow.setAlwaysOnTop(false)
  })

  if (Constants.IS_DEV_ENV) {
    await mainWindow.loadURL(Constants.APP_INDEX_URL_DEV)
  } else {
    await mainWindow.loadFile(Constants.APP_INDEX_URL_PROD)
  }

  return mainWindow
}

export const createErrorWindow = async (errorWindow) => {
  errorWindow = new BrowserWindow({
    title: Constants.APP_NAME,
    icon: getAppIcon(),
    show: false,
    resizable: Constants.IS_DEV_ENV,
    webPreferences: Constants.DEFAULT_WEB_PREFERENCES
  })

  errorWindow.setMenu(null)

  if (Constants.IS_DEV_ENV) {
    await errorWindow.loadURL(`${Constants.APP_INDEX_URL_DEV}#/error`)
  } else {
    await errorWindow.loadFile(Constants.APP_INDEX_URL_PROD, { hash: 'error' })
  }

  errorWindow.on('ready-to-show', () => {
    errorWindow.show()
    errorWindow.focus()
  })

  errorWindow.webContents.on('did-frame-finish-load', () => {
    if (Constants.IS_DEV_ENV) {
      errorWindow.webContents.openDevTools()
    }
  })

  return errorWindow
}
