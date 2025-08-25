export abstract class DioAccount {
  private readonly name: string;
  private readonly accountNumber: number;
  private balance: number = 0;
  private status: boolean = true;

  constructor(name: string, accounNumber: number) {
    this.name = name;
    this.accountNumber = accounNumber;
  }

  getName = (): string => {
    return this.name;
  };

  getAccountNumber = (): number => {
    return this.accountNumber;
  };

  deposit = (value: number): void => {
    if (this.validateStatus()) {
      if (value > 0) {
        this.balance += value;
        console.log(`${this.name} depositou R$${value}. Novo saldo: R$${this.balance}`);
      } else {
        console.log("Valor de depósito deve ser maior que zero.");
      }
    }
  };

  withdraw = (value: number): void => {
    if (this.validateStatus()) {
      if (value > 0 && this.balance >= value) {
        this.balance -= value;
        console.log(`${this.name} sacou R$${value}. Novo saldo: R$${this.balance}`);
      } else if (value <= 0) {
        console.log("Valor de saque deve ser maior que zero.");
      } else {
        console.log("Saldo insuficiente para saque.");
      }
    }
  };

  getBalance = (): number => {
    return this.balance;
  };

  protected validateStatus = (): boolean => {
    if (this.status) {
      return this.status;
    }
    throw new Error("Conta inválida");
  };

  protected addToBalance = (value: number): void => {
    this.balance += value;
  };
  protected subtractFromBalance = (value: number): void => {
    this.balance -= value;
  };
}
