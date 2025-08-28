import { tool } from '@langchain/core/tools';
import { TavilySearch } from '@langchain/tavily';
import { planObject, responseObject, timeObj } from './data';
import dayjs from 'dayjs';

// export const tools = []

export const search = new TavilySearch({
  maxResults: 5,
  topic: 'general',
  tavilyApiKey: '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'
});

export const time = tool(() => dayjs().format('YYYY-MM-DD HH:mm:ss'), {
  name: 'time',
  description: 'get current time',
  schema: timeObj
})

export const responseTool = tool(() => {}, {
  name: 'response',
  description: 'Respond to the user',
  schema: responseObject
});

export const planTool = tool(() => {}, {
  name: 'plan',
  description: 'This tool is used to plan the steps to folow.',
  schema: planObject
});