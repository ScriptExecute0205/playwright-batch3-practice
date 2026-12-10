import {test, expect} from '@playwright/test';

test('User Management Table - Demo Automation TV Site ', async({page})=>{
    await page.goto('https://demo.testautomationtv.com/demo/table');

    const userManagementTable = page.getByRole('grid',{name:'User management data'});
    const lastNameHeader = page.locator('#user-management-table thead tr th:nth-child(3)');
    const johnFirstName =  page.locator('#user-management-table tbody tr:nth-child(2) td:nth-child(2)');

});