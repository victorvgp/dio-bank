import { DioAccount } from "./DioAccount";

export class CompanyAccount extends DioAccount {
  constructor(name: string, accountNumber: number) {
    super(name, accountNumber);
  }

  getLoan = (value: number): void => {
    try {
      if (this.validateStatus()) {
        if (value > 0) {
          this.addToBalance(value);
          console.log(`${this.getName()} pegou um empréstimo de R$${value}. Novo saldo: R$${this.getBalance()}`);
        } else {
          console.log("Valor do empréstimo deve ser maior que zero.");
        }
      }
    } catch (error) {
      console.log("Conta inválida para empréstimo.");
    }
  };
}
