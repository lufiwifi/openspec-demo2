## ADDED Requirements

### Requirement: Todo Ownership
Each todo item SHALL belong to exactly one user.

#### Scenario: Create todo with ownership
- **WHEN** authenticated user creates a new todo
- **THEN** system associates the todo with the current user
- **AND** the todo is only accessible by that user

### Requirement: Data Isolation
Users SHALL only access their own todo items.

#### Scenario: List own todos
- **WHEN** user requests todo list
- **THEN** system returns only todos belonging to that user

#### Scenario: Access other user's todo
- **WHEN** user tries to access todo belonging to another user
- **THEN** system returns 404 Not Found (not 403, to avoid information leakage)

#### Scenario: Modify other user's todo
- **WHEN** user tries to update/delete todo belonging to another user
- **THEN** system returns 404 Not Found
