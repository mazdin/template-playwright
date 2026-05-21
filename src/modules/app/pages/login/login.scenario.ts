import BaseScenario from "../../../../base/base-scenario";

export default interface LoginScenario extends BaseScenario {
    performLogin(): Promise<void>;
    performWrongLogin(): Promise<void>;
}
