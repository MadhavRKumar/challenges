import gleam/result
import gleam/string
import gleam/int
import gleam/list
import simplifile
import day1/internal

pub fn main() -> Int {
  result.unwrap(read_file(), [])
  |> internal.mult_three_most_common_ids
  |> echo
}

fn read_file() -> Result(List(Int), simplifile.FileError) {
  use filepath <- result.try(simplifile.resolve("./src/input.txt"))
  use contents <- result.try(simplifile.read(filepath)) 
  string.split(contents, "\n")
  |> list.map(int.parse)
  |> result.values
  |> Ok
}

