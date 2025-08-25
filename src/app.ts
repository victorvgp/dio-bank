import { CompanyAccount } from "./class/CompanyAccount";
import { PeopleAccount } from "./class/PeopleAccount";
import { BonusAccount } from "./class/BonusAccount";

const peopleAccount = new PeopleAccount(1, "Victor", 10);
console.log("PeopleAccount:");
peopleAccount.deposit(200);
peopleAccount.withdraw(50);
console.log(`Saldo final: R$${peopleAccount.getBalance()}`);

const companyAccount = new CompanyAccount("DIO", 20);
console.log("\nCompanyAccount:");
companyAccount.deposit(500);
companyAccount.withdraw(100);
companyAccount.getLoan(1000);
console.log(`Saldo final: R$${companyAccount.getBalance()}`);

const bonusAccount = new BonusAccount("Conta Bônus", 99);
console.log("\nBonusAccount:");
bonusAccount.deposit(100);
bonusAccount.withdraw(30);
console.log(`Saldo final: R$${bonusAccount.getBalance()}`);
