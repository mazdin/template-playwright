import { test as base } from "@playwright/test";
import { AppPages } from "../../src/modules/app/app-pages";
import LoginPage from "../../src/modules/app/pages/login/login.page";

// Tambahkan semua page import di sini
// import DashboardPage from "../../src/modules/app/pages/dashboard/dashboard.page";

export const test = base.extend<AppPages>({
    loginPage: async ({ page }, use) => await use(new LoginPage(page)),
    // TODO: daftarkan semua page sebagai fixture di sini
    // dashboardPage: async ({ page }, use) => await use(new DashboardPage(page)),
});
