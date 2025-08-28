import { HumanMessage } from '@langchain/core/messages';
import { agentExector, planner } from './src/agent';
import { app } from './src/graph';


const main = async () => {
  // const result = await agentExector.invoke({
  //   messages: [
  //     new HumanMessage('What is the winner of the us open?')
  //   ]
  // });

  // console.log(result);

  // const result = await planner.invoke({
  //   objective: "杭州今天的天气如何？",
  // });

  // console.log(result);

  const config = { recursionLimit: 50 };

  const inputs = {
    input: '杭州今天的天气如何？'
  };

  for await (const event of await app.stream(inputs, config)) {
    console.log(JSON.stringify(event, null, '  '))
  }
}

main();