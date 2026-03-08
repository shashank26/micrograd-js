export class Soma {
  public gradient: number = 0;
  public _backward: () => void = () => {};

  constructor(
    public value: number,
    private children: Set<Soma> = new Set(),
    private operation: "+" | "*" | "" = "",
  ) {}

  get Label() {
    return `Value: ${this.value} | Grad: ${this.gradient}`;
  }

  get Children() {
    return [...this.children.values()];
  }

  get Operation() {
    return this.operation;
  }

  add(other: number | Soma): Soma {
    const otherSoma: Soma = other instanceof Soma ? other : new Soma(other);

    const output = new Soma(
      this.value + otherSoma.value,
      new Set([this, otherSoma]),
      "+",
    );
    output._backward = () => {
      /* 
       How its calculated:
        O = A + B
        dO/dA = 1
        dO/dB = 1

        when chain rule is applied:
        dO/dA = dO/dO * dO/dA = 1 * 1 = 1
        dO/dB = dO/dO * dO/dB = 1 * 1 = 1

        why it is 1?

        lets say minimum change h = 0.0001

        and we want to calculate dO/dA, so we will change A by h and see how O changes:
        O = A + B
        A` = A + h
        dO/dA = ((A` + B) - (A + B))/h
        for derivate h is extremely small value converging to 0 but not 0,
        now,
        dO/dA = (A` - A)/h
        Replacing A` with A + h
        dO/dA = ((A + h) - A)/h
        dO/dA = h/h
        dO/dA = 1

        same applies for dO/dB, here B` = B + h, A stays A.
       *


      */
      this.gradient += output.gradient;
      otherSoma.gradient += output.gradient;
    };
    return output;
  }

  multiply(other: number | Soma): Soma {
    const otherSoma: Soma = other instanceof Soma ? other : new Soma(other);

    const output = new Soma(
      this.value * otherSoma.value,
      new Set([this, otherSoma]),
      "*",
    );
    output._backward = () => {
      /*
        How its calculated:
        O = A * B
        dO/dA = B
        dO/dB = A

        when chain rule is applied:
        dO/dA = dO/dO * dO/dA = 1 * B = B
        dO/dB = dO/dO * dO/dB = 1 * A = A

        How to calculate dO/dA and dO/dB?
        
        lets say minimum change h = 0.0001

        lets calculate dO/dA, so we will change A by h and see how O changes:
        O = A * B
        A` = A + h
        dO/dA = ((A` * B) - (A * B))/h
        for derivate h is extremely small value converging to 0 but not 0,
        now,
        dO/dA = (A` - A)/h * B
        Replacing A` with A + h
        dO/dA = ((A + h) - A)/h * B
        dO/dA = h/h * B
        dO/dA = B
        
        same applies for dO/dB, here B` = B + h, A stays A.
       
      */
      this.gradient += output.gradient * otherSoma.value;
      otherSoma.gradient += output.gradient * this.value;
    };
    return output;
  }

  backwardPass() {
    /*
    Backward pass is the process of calculating the gradients for each node in the computational graph.
    */
    this._backward();
    for (let child of this.Children) {
      child.backwardPass();
    }
  }

  setInitialGradient() {
    this.gradient = 1;
  }

  toString(): string {
    return this.value.toString();
  }
}
