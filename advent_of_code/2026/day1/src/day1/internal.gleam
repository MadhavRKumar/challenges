import gleam/dict
import gleam/int
import gleam/list
import gleam/option
import gleam/order

pub fn mult_three_most_common_ids(ids: List(Int)) -> Int {
  ids
  |> count
  |> sort(order.reverse(int.compare))
  |> mult_top
}

pub fn mult_three_least_common_ids(ids: List(Int)) -> Int {
  ids
  |> count
  |> sort(int.compare)
  |> mult_top
}

fn count(numbers: List(Int)) -> dict.Dict(Int, Int) {
  let increment = fn(x) {
    case x {
      option.Some(i) -> i + 1
      option.None -> 0
    }
  }
  list.fold(numbers, dict.new(), fn(acc, n) { dict.upsert(acc, n, increment) })
}

fn sort(
  numbers_by_count: dict.Dict(Int, Int),
  sort_fn: fn(Int, Int) -> order.Order,
) -> List(Int) {
  let sort_by = fn(a, b) {
    let #(_, first) = a
    let #(_, second) = b
    sort_fn(first, second)
  }
  numbers_by_count
  |> dict.to_list
  |> list.sort(sort_by)
  |> list.map(fn(n) { n.0 })
}

fn mult_top(numbers: List(Int)) -> Int {
  case numbers {
    [a, b, c, ..] -> a * b * c
    _ -> 0
  }
}
