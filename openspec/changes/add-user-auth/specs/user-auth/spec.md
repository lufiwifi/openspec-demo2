## ADDED Requirements

### Requirement: User Registration
The system SHALL allow users to register with username, email, and password.

#### Scenario: Successful registration
- **WHEN** user sends POST /api/v1/auth/register with valid username, email, password
- **THEN** system creates user account and returns user data (without password)
- **AND** password is stored as bcrypt hash

#### Scenario: Duplicate username
- **WHEN** user tries to register with existing username
- **THEN** system returns 409 Conflict error

#### Scenario: Duplicate email
- **WHEN** user tries to register with existing email
- **THEN** system returns 409 Conflict error

### Requirement: User Login
The system SHALL authenticate users with username and password, returning a JWT token.

#### Scenario: Successful login
- **WHEN** user sends POST /api/v1/auth/login with valid credentials
- **THEN** system returns JWT token with 24-hour expiration
- **AND** returns user profile information

#### Scenario: Invalid credentials
- **WHEN** user sends login request with wrong password
- **THEN** system returns 401 Unauthorized error (without revealing which field is wrong)

### Requirement: JWT Authentication
The system SHALL validate JWT tokens on protected endpoints.

#### Scenario: Valid token
- **WHEN** user sends request with valid Authorization: Bearer <token> header
- **THEN** system processes the request and identifies the user

#### Scenario: Missing token
- **WHEN** user sends request to protected endpoint without token
- **THEN** system returns 401 Unauthorized error

#### Scenario: Invalid token
- **WHEN** user sends request with expired or malformed token
- **THEN** system returns 401 Unauthorized error
