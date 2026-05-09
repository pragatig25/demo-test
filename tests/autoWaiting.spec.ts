import{test,expect}from '@playwright/test'
import { setSourceMapsSupport } from 'node:module'

test.beforeEach(async({page})=>{
    await page.goto('http://uitestingplayground.com/ajax')
    await page.getByText('Button Triggering AJAX Request').click()
    
})
 test('auto waiting', async({page})=>{
    const successButton=page.locator('.bg-success')
    //await successButton.click()

   // const text=await successButton.alltextContent()
  // await successButton.waitFor({ state: "attached" });
  //const text=await successButton.allTextContents()
    //expect(text).toContain('Data loaded with AJAX get request.')

    await expect(successButton).toHaveText('Data loaded with AJAX get request.',{timeout:20000})
}) 

test('alternative waits', async({page})=>{
    const successButton=page.locator('.bg-success')
    //wait for element 
    //await page.waitForSelector('.bg-success')
    //wait for particular test
    await page.waitForResponse('http://uitestingplayground.com/ajaxdata')

    //wait for networrk call to be completed('NOT RECOMMENDED')
    await page .waitForLoadState('networkidle')
    const text=await successButton.allTextContents()

    expect(text).toContain('Data loaded with AJAX get request.')

    
})

test ('timeout', async({page})=>{
    const successButton=page.locator('.bg-success')
      
    await successButton.click()
})
    
