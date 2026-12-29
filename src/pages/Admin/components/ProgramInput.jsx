// ProgramInput: one box to choose a program from the list, or to type a new name.
// "value" is the program's slug for a listed program, otherwise the typed text.
// It is a native <input list>, so the browser handles the drop-down, the keyboard and screen readers.
// Example: <ProgramInput value={form.program} programs={catalogue.programs} onChange={(value, program) => …} />
//   program → the matching catalogue program, or undefined when the name is new
import { matchProgram } from "../../../utils/matchProgram.js";

export default function ProgramInput({ value, programs, onChange, ...rest }) {
  const listed = programs.find((program) => program.slug === value);

  function change(input) {
    const match = matchProgram(programs, input.target.value);
    onChange(match ? match.slug : input.target.value, match);
  }

  return (
    <>
      <input
        type="search"
        list="program-names"
        value={listed ? listed.name : value}
        onChange={change}
        maxLength={100}
        autoComplete="off"
        placeholder="Choose or type a program"
        {...rest}
      />
      <datalist id="program-names">
        {programs.map((program) => <option key={program.slug} value={program.name} />)}
      </datalist>
    </>
  );
}
