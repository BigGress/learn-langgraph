import { createReactAgent } from '@langchain/langgraph/prebuilt';
import { TavilySearch } from '@langchain/tavily';

import { z } from 'zod';
import { model } from './src/models';

// @ts-ignore
// const search = tool(async ({ query }) => {
//   if (
//     query.toLowerCase().includes('sf') ||
//     query.toLowerCase().includes('san francisco')
//   ) {
//     return "It's 60 degrees and foggy.";
//   }
//   return "It's 90 degrees and sunny.";
// }, {
//   name: 'search',
//   description: 'Search the web for information',
//   schema: z.object({
//     query: z.string().describe('The query to use in your search'),
//   }),
// });
// const search = new BingSerpAPI('8ee04cfac5a743919b1d23233f55c4e2')
const search = new TavilySearch({
  maxResults: 5,
  topic: 'general',
  tavilyApiKey: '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'
});

const agent = createReactAgent({
  llm: model,
  tools: [search],
});

(async () => {
  const result = await agent.invoke({
    // input: 'What is the weather in San Francisco?',
    messages: [
      {
        role: "user",
        content: "搜索北京今天的天气",
      },
    ]
  });
  console.log(result);

  debugger;
})();