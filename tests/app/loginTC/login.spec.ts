import { test } from "../injection";

test.describe("Login Feature", () => {
    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigateHere();
    });

    test("TC-LOGIN-001 | Verify login page elements", async ({ loginPage }) => {
        await loginPage.performCheckInitialElements();
    });

    test("TC-LOGIN-002 | Verify successful login", async ({ loginPage }) => {
        await loginPage.performLogin();
    });

    test("TC-LOGIN-003 | Verify failed login with wrong credentials", async ({ loginPage }) => {
        await loginPage.performWrongLogin();
    });
});
