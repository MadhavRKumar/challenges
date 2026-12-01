import day1/internal
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import simplifile

pub fn main() -> Nil {
  let numbers = result.unwrap(read_file(), [])

  numbers
  |> internal.mult_three_most_common_ids
  |> echo

  numbers
  |> internal.mult_three_least_common_ids
  |> echo

  Nil
}

fn read_file() -> Result(List(Int), simplifile.FileError) {
  use filepath <- result.try(simplifile.resolve("./src/input.txt"))
  use contents <- result.try(simplifile.read(filepath))
  string.split(contents, "\n")
  |> list.map(int.parse)
  |> result.values
  |> Ok
}
