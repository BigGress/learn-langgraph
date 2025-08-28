// import { JsonOutputParser,  } from "@langchain/core/output_parsers";
import { JsonOutputToolsParser } from "@langchain/core/output_parsers/openai_tools";


export const jsonParser = new JsonOutputToolsParser();