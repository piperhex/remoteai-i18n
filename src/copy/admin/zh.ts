import part1 from './zh1';
import part2 from './zh2';
import part3 from './zh3';
import { zh as mailboxOAuth } from './mailboxOAuth';
import { zh as mailboxPush } from './mailboxPush';
import { zh as browserHome } from './browserHome';
import { zh as browserExtensions } from './browserExtensions';
import { zh as fileSharing } from './fileSharing';
import { zh as browserAgents } from './browserAgents';
import { zh as discoveryClicks } from './discoveryClicks';
export default { ...discoveryClicks, ...mailboxPush, ...mailboxOAuth, ...browserAgents, ...browserExtensions,
  ...part1, ...part2, ...part3, ...browserHome, ...fileSharing };
