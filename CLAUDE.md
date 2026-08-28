# Project Conventions

## Stack
- Language: JavaScript / React
- Package manager: npm
- Editor: Cursor

## Commit style
This project follows Conventional Commits (https://www.conventionalcommits.org/).

## Rules learned from AI-assisted form-building drill (FE-02)

1. Forms must use react-hook-form with Controller-wrapped inputs (not register()), and zod for validation schemas — never uncontrolled inputs.
2. Every invalid field must have aria-invalid="true" AND aria-describedby pointing to a stable id on its error message element. aria-invalid alone is not sufficient — without aria-describedby, screen reader users are told a field is wrong but never told why.
3. Any AI-generated form component must ship with unit tests (React Testing Library) covering at least: required-field validation, format validation, and a successful submit case. Do not accept a form component without running its tests first — untested code shipped a real bug (a mangled ellipsis character in a button label) that went unnoticed in the untested round.