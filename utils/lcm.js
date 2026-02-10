const gcd = (a, b) => {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
};

const lcm = (a, b) => (a * b) / gcd(a, b);

export function calculateLCM(values) {
  return values.reduce((acc, val) => lcm(acc, val));
}