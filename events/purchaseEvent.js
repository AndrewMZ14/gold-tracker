//File for the purchase EventEmitter
import EventEmitter from "node:events"
import { logPurchase } from "../utils/logPurchase.js"

export const purchaseEventEmitter = new EventEmitter()

purchaseEventEmitter.on('purchase', logPurchase)

