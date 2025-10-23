import {Dado, Quando, E, Entao} from '@cucumber/cucumber'
import {chromium} from 'playwright'
import LoginPage from '../pages/LoginPage'
import InventoryPage from '../pages/InventoryPage'

// Variaveis para o playwright
const browser, context, page
// Variaveis dos objetos
const loginPage, inventoryPage