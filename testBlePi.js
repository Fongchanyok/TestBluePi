import { test, expect } from '@playwright/test';

test('To Do List', async ({ page }) => {
    const AddItemBtn = page.getByRole('link', { name: 'Add Item' })
    const ToDoTaskBtn = page.getByRole('link', { name: 'To-Do Tasks' })
    const CompletedBtn = page.getByRole('link', { name: 'Completed' })
    const NewTaskField = page.locator('#new-task')
    const AddBtn = page.getByRole('button', { name: 'add' })
    const CheckBox = page.locator('label')
    const DeleteBtn = page.getByRole('button', { name: 'Delete' })
    await page.goto('https://abhigyank.github.io/To-Do-List/');
    await expect(AddItemBtn).toBeVisible()
    await expect(ToDoTaskBtn).toBeVisible()
    await expect(CompletedBtn).toBeVisible()
    await expect(NewTaskField).toBeVisible()
    await NewTaskField.type('Testing', { delay: 150 })
    await AddBtn.click({ delay: 300 })
    await expect(DeleteBtn).toBeVisible()
    await DeleteBtn.click({ delay: 400 })
    await page.pause()
})