import Realm, { BSON } from 'realm'

export class TempData extends Realm.Object {
  static schema = {
    name: 'TempData',
    properties: {
      id: {
        type: 'objectId',
        default: () => new BSON.ObjectID()
      },
      name: {
        type: 'string'
      },
      randomValues: {
        type: 'object',
        objectType: 'RandomValues',
        default: {}
      },
      arrValues: {
        type: 'list',
        objectType: 'int',
        default: [0]
      },
      createdAt: {
        type: 'date',
        default: () => new Date()
      },
      updatedAt: {
        type: 'date',
        default: () => new Date()
      }
    },
    primaryKey: 'id'
  }
}

/**
 * EmbeddedObject
 */
export class RandomValues extends Realm.Object {
  static schema = {
    name: 'RandomValues',
    embedded: true,
    properties: {
      value: {
        type: 'string'
      },
      createdAt: {
        type: 'date',
        default: () => new Date()
      },
      updatedAt: {
        type: 'date',
        default: () => new Date()
      }
    }
  }
}
export default {
  TempData,
  RandomValues
}
