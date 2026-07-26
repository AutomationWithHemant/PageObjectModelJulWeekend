import {test,expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import { InventoryPage } from '../pages/InventoryPage'
import { CartPage } from '../pages/CartPage'

test('Verification of cart',async({page})=>{
    const loginPageObj = new LoginPage(page)
    await loginPageObj.goToApplication()
    await loginPageObj.doLogin("standard_user","secret_sauce")

    const inventoryPageObj = new InventoryPage(page)
    await inventoryPageObj.backPackAddToCart()
    await inventoryPageObj.clickOnCartIcon()

    const cartPageObj = new CartPage(page)
    await expect(cartPageObj.cartPageTitle).toHaveText("Your Cart")
    await cartPageObj.goToCheckoutPage()
   
})