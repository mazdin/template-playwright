import BaseUrl from "../../base/base-url";

export default class AppUrls extends BaseUrl {
    private static _instance: AppUrls;

    static get Instance(): AppUrls {
        return AppUrls._instance ?? (AppUrls._instance = new AppUrls());
    }

    baseUrl = (): string => process.env.BASE_URL ?? "";

    get get() {
        return {
            login: {
                loginUrl: "/login",
            },
            dashboard: {
                dashboardUrl: "/dashboard",
            },
            // TODO: tambahkan URL halaman lainnya di sini
        };
    }
}
