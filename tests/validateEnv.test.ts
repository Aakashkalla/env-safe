import { test, expect, afterEach } from "vitest";
import { validateEnv } from "../src/index.js";

const originalPort = process.env.PORT;
const originalDatabaseUrl = process.env.DATABASE_URL;
const originalDebug = process.env.DEBUG;

const schema = {
  PORT: {
    type: "number",
  },
};

const stringSchema = {
  DATABASE_URL: {
    type: "string",
  },
};

const booleanSchema = {
  DEBUG: {
    type: "boolean",
  },
};

const enumSchema = {
  NODE_ENV: {
    enum: ["development", "production", "test"],
  },
};

afterEach(() => {
  if (originalPort === undefined) {
    delete process.env.PORT;
  } else {
    process.env.PORT = originalPort;
  }

  if (originalDatabaseUrl === undefined) {
    delete process.env.DATABASE_URL;
  } else {
    process.env.DATABASE_URL = originalDatabaseUrl;
  }

  if (originalDebug === undefined) {
    delete process.env.DEBUG;
  } else {
    process.env.DEBUG = originalDebug;
  }
});

test("parse a valid number environment variable", () => {
  process.env.PORT = "3000";
  const result = validateEnv(schema);
  expect(result).toEqual({
    PORT: 3000,
  });
});

test("throws when number environment variable contains invalid data", () => {
  process.env.PORT = "hello";
  expect(() => validateEnv(schema)).toThrow(
    `Invalid environment variable: PORT
Expected type: number
Received: hello`,
  );
});

test("throws when required environment variable is missing", () => {
  delete process.env.PORT;
  expect(() => validateEnv(schema)).toThrow(
    "Missing required environment variable: PORT",
  );
});

test("treats empty string as missing environment variable", () => {
  process.env.PORT = "";
  expect(() => validateEnv(schema)).toThrow(
    "Missing required environment variable: PORT",
  );
});

test("parses a valid string environment variable", () => {
  process.env.DATABASE_URL = "postgres://localhost";
  const result = validateEnv(stringSchema);
  expect(result).toEqual({
    DATABASE_URL: "postgres://localhost",
  });
});

test("parses true boolean environment variable", () => {
  process.env.DEBUG = "true";
  const result = validateEnv(booleanSchema);
  expect(result).toEqual({
    DEBUG: true,
  });
});

test("parses false boolean environment variable", () => {
  process.env.DEBUG = "false";
  const result = validateEnv(booleanSchema);
  expect(result).toEqual({
    DEBUG: false,
  });
});

test("throws when boolean environment variable contains invalid values", () => {
  const invalidValues = ["yes", "no", "1", "0"];

  for (const value of invalidValues) {
    process.env.DEBUG = value;

    expect(() => validateEnv(booleanSchema)).toThrow(
      `Invalid environment variable: DEBUG
Expected type: boolean
Received: ${value}`,
    );
  }
});

test("parses a valid enum environment variable", () => {
  process.env.NODE_ENV = "development";
  const result = validateEnv(enumSchema);
  expect(result).toEqual({
    NODE_ENV: "development",
  });
});

test("throws when enum environment variable contains invalid data", () => {
  process.env.NODE_ENV = "staging";
  expect(() => validateEnv(enumSchema)).toThrow(
    `Invalid environment variable: NODE_ENV
Expected one of: development,production,test
Received: ${process.env.NODE_ENV}`,
  );
});

test("allows missing optional environmental variable", () => {
  const schema = {
    PORT: {
      type: "number",
      optional: true,
    },
  };

  const result = validateEnv(schema);

  expect(result).toEqual({});
});

test("validates optional environment variable when present", () => {
    process.env.PORT = "hello";

    const schema = {
        PORT: {
            type: "number",
            optional: true
        }
    };

    expect(() => validateEnv(schema)).toThrow(
`Invalid environment variable: PORT
Expected type: number
Received: hello`
    );
});

test("uses default value when environment variable is missing", () => {
  delete process.env.PORT;

  const schema = {
    PORT: {
      type: "number",
      default : 3000
    }
  }

  const result = validateEnv(schema);

  expect(result).toEqual({
    PORT : 3000
  })
})

test("environment variable overrides default value", () => {
  process.env.PORT = "5000";

  const schema = {
    PORT: {
      type: "number",
      default : 3000 
    }
  }

  const result = validateEnv(schema);

  expect(result).toEqual({
    PORT : 5000
  })
})