# env-armor

Lightweight environment variable validation for Node.js.

## Installation

```bash
npm install env-armor
```

## Usage

```js
import { validateEnv } from "env-armor";

const env = validateEnv({
  PORT: {
    type: "number",
  },
  DEBUG: {
    type: "boolean",
  },
  DATABASE_URL: {
    type: "string",
  },
  NODE_ENV: {
    enum: ["development", "production", "test"],
  },
});

console.log(env.PORT);
```

## Supported Types

### Number

```js
PORT: {
  type: "number";
}
```

### String

```js
DATABASE_URL: {
  type: "string";
}
```

### Boolean

```js
DEBUG: {
  type: "boolean";
}
```

Accepted values:

- true
- false

### Enum

```js
NODE_ENV: {
  enum: ["development", "production", "test"];
}
```

## Error Examples

### Missing variable

```txt
Missing required environment variable: PORT
```

### Invalid number

```txt
Invalid environment variable: PORT
Expected type: number
Received: hello
```

## License

MIT