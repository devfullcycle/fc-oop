class Item {
  constructor(
    public id: number,
    public name: string,
    public price: number
  ) {}
}

class CarrrinhoCompras {
  // private item: Item;
  private items: Item[] = [];

  getTotal(): number {
    return this.items.reduce((total, item) => total + item.price, 0);
  }

  addItem(item: Item): void {
    this.items.push(item);
  }

  removeItem(item: Item): void {
    this.items = this.items.filter(i => i.id !== item.id);
  }

  clear(): void {
    this.items = [];
  }
}

export {}