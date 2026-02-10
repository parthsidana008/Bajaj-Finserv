const gcd = (a, b) => {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
};

export function calculateHCF(values) {
  return values.reduce((acc, val) => gcd(acc, val));
}