import { createReactAgent } from '@langchain/langgraph/prebuilt';
import { model, thinkModel } from './models';
import { planTool, responseTool, search, time } from './tools';
import { planObject } from './data';
import { plannerPrompt, replannerPrompt } from './template';
import { jsonParser } from './parser';

export const agentExector = createReactAgent({
  llm: model,
  tools: [search, time]
});

const structuredModel = model.withStructuredOutput(planObject);
export const planner = plannerPrompt.pipe(structuredModel);


export const replanner = replannerPrompt.pipe(
  model.bindTools([
    planTool,
    responseTool
  ])
).pipe(jsonParser);