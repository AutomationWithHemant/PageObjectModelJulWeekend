import { test as baseTest} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import { InventoryPage } from '../pages/InventoryPage'
import { CartPage } from '../pages/CartPage'

type POMFixturesType = {
    loginPage : LoginPage

}

baseTest.extent<PomFixtures>({
    loginPage: async({page},use) => {
    const loginPageObj = new LoginPage(page)
    }
})

