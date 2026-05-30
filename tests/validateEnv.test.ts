import {test, expect, afterEach} from "vitest";
import { validateEnv } from "../src/index.js";

const originalPort = process.env.PORT;

const schema = {
    PORT : {
        type : "number"
    }
}

const stringSchema = {
    DATABASE_URL : {
        type : "string"
    }
}

afterEach(()=>{
    if(originalPort===undefined){
        delete process.env.PORT;
    }else{
        process.env.PORT = originalPort;
    }
})

test("parse a valid number environment variable", ()=>{
    process.env.PORT = "3000";
    const result = validateEnv(schema);
    expect(result).toEqual({
        PORT : 3000
    })
})

test("throws when number environment variable contains invalid data", ()=>{
    process.env.PORT = "hello";
    expect(()=> validateEnv(schema)).
    toThrow(
`Invalid environment variable: PORT
Expected type: number
Received: hello`)
})

test("throws when required environment variable is missing", () =>{
    delete process.env.PORT;
    expect(()=> validateEnv(schema)).toThrow(
        "Missing required environment variable: PORT"
    );
})

test("treats empty string as missing environment variable", ()=>{
    process.env.PORT = "";
    expect(()=>validateEnv(schema)).toThrow("Missing required environment variable: PORT")
})

test("parses a valid string environment variable", () =>{
    process.env.DATABASE_URL = "postgres://localhost";
    const result = validateEnv(stringSchema)
    expect(result).toEqual({
        DATABASE_URL : "postgres://localhost"
    });
})