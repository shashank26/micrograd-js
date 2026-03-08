import { Soma } from "./soma";
import { Render } from "./tree";

const a = new Soma(2);
const b = new Soma(-3);
const c = new Soma(10);
let e = a.multiply(b);
let d = e.add(c);
const f = new Soma(-2);
let O = d.multiply(f);

/*------- One step of optimization -------*/
/* 
    What we are doing here?
    We are calculating the gradient of O with respect to a, b, c, d, e, f and
    then we will update the values of a, b, c, d, e, f using the gradients.
*/

/*------- backward pass -------------*/
O.setInitialGradient();
O.backwardPass();
Render(O);
/*------- end backward pass -------------*/


/*--------- forward pass -------------*/


/*
    what is happening here?

    This portion is forward pass. Here we are updating the values of 
    a, b, c, d, e, f using the gradients calculated in the backward pass.

    Why are we using a nudge value, that is small?

    This is to adjust the value of the end Output value,
    in the direction of gradient (+ve or -ve).
    If we want to increase the output we apply +ve nudge and vice versa.
*/
const nudge = 0.01;

a.value += nudge * a.gradient;
b.value += nudge * b.gradient;
c.value += nudge * c.gradient;
f.value += nudge * f.gradient;
e = a.multiply(b);
d = e.add(c);
O = d.multiply(f);
Render(O);

/*--------- end forward pass -------------*/

/*------- end One step of optimization -------*/




