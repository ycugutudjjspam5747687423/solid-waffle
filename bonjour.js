function numc3s(a=1,b=2,c=3) {
if (a>b && a>c) {
    console.log("a est le plus grans");
} else if (b>a && b>c) {
    console.log("b est le plus grans");
} else if (c>a && c>b) {
    console.log("c est le plus grans");
} else if (a==b && b==c) {
    console.log("tout est égale");
} else {
   console.error("erreur de code");
}
}
numc3s(1,2,3);
numc3s(2,6,3);
numc3s(30,10,8);
numc3s(0,0,0);