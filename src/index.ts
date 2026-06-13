export function validateEnv(schema : any) {
    const result : any = {};
    for(const key in schema){
      let value = process.env[key];
      if (
        (value === undefined || value === "") && schema[key].default !== undefined
      ) {
        value = String(schema[key].default)
        }
        if (schema[key].optional && (value===undefined || value==="")) continue;
        if(value === undefined || value === ""){
          throw new Error(`Missing required environment variable: ${key}`)
        }
        if(schema[key].enum){
            const allowedValues = schema[key].enum;
            if(!allowedValues.includes(value)){
                throw new Error(
            `Invalid environment variable: ${key}
Expected one of: ${schema[key].enum}
Received: ${value}`
                )
            }
            result[key] = value;
        }
        if(schema[key].type==="boolean"){
            if(value !== "true" && value !== "false"){
                throw new Error(
            `Invalid environment variable: ${key}
Expected type: ${schema[key].type}
Received: ${value}`)
            }
            const convertedValue = value === "true";
            result[key] = convertedValue;
        }
        if(schema[key].type === "string"){
            result[key] = value;
        }
        if(schema[key].type === "number"){
            const convertedValue = Number(value);
            if(Number.isNaN(convertedValue)){
                throw new Error(
            `Invalid environment variable: ${key}
Expected type: ${schema[key].type}
Received: ${value}`)
            }
            result[key] = convertedValue;
        }
    }
    return result
}
