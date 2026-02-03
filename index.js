function countPositivesSumNegatives(input) {
  if (input === null || input.length === 0) {
    return [];
  }
  let pos = 0
  let sum = 0
  for (let i = 0; i < input.length; i++) {
    if (input[i] > 0) {
      pos += 1
    } else if (input[i] < 0) {
      sum += input[i]
    }
  }
  return [pos, sum]
}