import day1/internal
import gleeunit

const test_numbers = [
  57,
  57,
  55,
  57,
  76,
  78,
  57,
  45,
  43,
  78,
  43,
  76,
  43,
  78,
  57,
  45,
  57,
  76,
  43,
  43,
  76,
]

pub fn main() -> Nil {
  gleeunit.main()
}

pub fn mult_three_most_common_ids_test() {
  assert internal.mult_three_most_common_ids(test_numbers) == 186_276
}

pub fn mult_three_least_common_ids_test() {
  assert internal.mult_three_least_common_ids(test_numbers) == 193_050
}
