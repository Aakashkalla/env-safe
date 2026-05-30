import {test, expect} from "vitest";
import { validateEnv } from "../src/index.js";

const schema = {
    PORT : {
        type : "number"
    }
}

test("parse a valid number environment variable", ()=>{
    process.env.PORT = "3000";
    const result = validateEnv(schema);
    expect(result).toEqual({
        PORT : 3000
    })
})

test("throws when number environment variable contains invalid data", ()=>{
    process.env.PORT = "hello"
    expect(()=> validateEnv(schema)).
    toThrow(
`Invalid environment variable: PORT
Expected type: number
Received: hello`)
})