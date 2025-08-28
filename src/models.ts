import { ChatDeepSeek} from '@langchain/deepseek';

const apiKey = 'sk-105cdad635a24fcb81c5f9e63dea5227';

export const thinkModel = new ChatDeepSeek({
  model: 'deepseek-reasoner',
  apiKey
})

export const model = new ChatDeepSeek({
  model: 'deepseek-chat',
  apiKey
});
