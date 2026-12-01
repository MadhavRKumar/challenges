import gleam/int
import gleam/list
import gleam/dict
import gleam/option

pub fn mult_three_most_common_ids(ids: List(Int)) -> Int {
  ids
  |> count
  |> sort 
  |> mult_top
}

fn count(numbers: List(Int)) -> dict.Dict(Int, Int) {
  let increment = fn(x) {
    case x {
      option.Some(i) -> i + 1
      option.None -> 0
    }
  }
  list.fold(numbers, 
    dict.new(),
    fn(acc, n) {
      dict.upsert(acc, n, increment)
    }
  )
}

fn sort(numbers_by_count: dict.Dict(Int, Int)) -> List(Int) {
  let sort_numbers = fn(a,b) {
    let #(_, first) = a
    let #(_, second) = b
    int.compare(second, first)
  }
  numbers_by_count
  |> dict.to_list
  |> list.sort(sort_numbers)
  |> list.map(fn(n) { n.0 })
}

fn mult_top(numbers: List(Int)) -> Int {
  case numbers {
    [a, b, c, .._] -> a*b*c
    _ -> 0
  }
}
