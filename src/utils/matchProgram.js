// The catalogue program with this name (capital letters do not matter), if there is one.
export function matchProgram(programs, name) {
  return programs.find((program) => program.name.toLowerCase() === name.toLowerCase());
}
