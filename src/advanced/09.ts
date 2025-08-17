class Pessoa {
  private _idade: number;

  constructor(idade: number) {
    this._idade = idade;
    this.validate()
  }

  get idade(): number {
    return this._idade;
  }

  set idade(valor: number) {
    this._idade = valor;
    this.validate()
  }

  private validate() {
    if (this._idade <= 0) throw new Error("Idade inválida");
  }
}

const pessoa = new Pessoa(25);
console.log(pessoa.idade); // usa getter
pessoa.idade = 30;         // usa setter

export {}