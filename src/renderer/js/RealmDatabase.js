import Realm from 'realm'
import { RandomValues, TempData } from '../models/TempData'
import { ipcRenderer } from 'electron'
import Logger from './Logger'

export default class RealmDatabase {
  constructor(instance) {
    if (!instance) {
      throw new Error('Use `allocate` instead')
    }

    this._realm = instance
  }

  static hexStringToUint8Array(hexString) {
    const length = hexString.length / 2
    const bytes = new Uint8Array(length)

    for (let i = 0; i < length; i++) {
      bytes[i] = parseInt(hexString.substring(i * 2, i * 2 + 2), 16)
    }

    return bytes
  }

  static async open() {
    const realm = await new Realm({
      schema: [TempData, RandomValues],
      path: await ipcRenderer.invoke('onGetDatabasePath'),
      encryptionKey: new Uint8Array([
        65, 15, 0, 134, 56, 223, 76, 174, 39, 130, 6, 44, 210, 57, 181, 149, 77, 14, 24, 230, 252,
        2, 250, 89, 149, 61, 209, 98, 163, 94, 140, 68, 9, 117, 102, 216, 105, 69, 99, 79, 25, 146,
        110, 36, 107, 223, 147, 50, 227, 135, 249, 223, 16, 85, 47, 36, 168, 149, 91, 58, 238, 16,
        49, 123
      ]).buffer,
      schemaVersion: 2
    })

    return new RealmDatabase(realm)
  }

  createRandomString(length) {
    let result = ''
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    const charactersLength = characters.length
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength))
    }
    return result
  }

  getAnyData() {
    return this._realm.objects(TempData)
  }

  doCreateDummyData() {
    try {
      return this._realm.write(() => {
        return this._realm.create(TempData, {
          name: this.createRandomString(128),
          randomValues: {
            value: this.createRandomString(600)
          },
          createdAt: new Date(),
          updatedAt: new Date()
        })
      })
    } catch (e) {
      Logger.log(`error: ${e}`)
    }
  }

  doDeleteDummyData(id) {
    try {
      this._realm.write(() => {
        this._realm.delete(this._realm.objects(TempData).filtered('id == $0', id))
      })
    } catch (e) {
      Logger.log(`error: ${e}`)
    }
  }
}
