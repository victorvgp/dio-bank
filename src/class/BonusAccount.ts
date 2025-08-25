import { DioAccount } from "./DioAccount";

export class BonusAccount extends DioAccount {
  constructor(name: string, accountNumber: number) {
    super(name, accountNumber);
  }

  deposit = (value: number): void => {
    if (this.validateStatus()) {
      if (value > 0) {
        const bonusValue = value + 10;
        this.addToBalance(bonusValue);
        console.log(`${this.getName()} depositou R$${value} + bônus R$10. Novo saldo: R$${this.getBalance()}`);
      } else {
        console.log("Valor de depósito deve ser maior que zero.");
      }
    }
  };
}
