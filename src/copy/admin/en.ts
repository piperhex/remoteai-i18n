import part1 from './en1';
import part2 from './en2';
import part3 from './en3';
import { en as mailboxOAuth } from './mailboxOAuth';
import { en as mailboxPush } from './mailboxPush';
import { en as browserHome } from './browserHome';
import { en as browserExtensions } from './browserExtensions';
import { en as fileSharing } from './fileSharing';
import { en as browserAgents } from './browserAgents';
import { en as discoveryClicks } from './discoveryClicks';
export default { ...discoveryClicks, ...mailboxPush, ...mailboxOAuth, ...browserAgents, ...browserExtensions,
  ...part1, ...part2, ...part3, ...browserHome, ...fileSharing };
